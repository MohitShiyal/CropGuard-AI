import type {
  PredictionResponse,
  AuthResponse,
  UserProfile,
  HistoryItem,
  ConversationItem,
  ChatMessageItem,
  WeatherData,
  WeatherAlertItem,
  AcreFieldScanResponse,
  AcreZoneDetail,
  PestTrapScanResponse,
  KVKReferralTicket,
  StateSurveillanceData,
  AdvisoryBroadcastResponse,
} from '@/types/prediction'

const rawBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000'
const API_BASE_URL = rawBaseUrl.replace(/\/+$/, '')

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('cropguard_auth_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export async function analyzeCrop(
  imageBlobOrFile: Blob | File,
  options?: {
    crop?: string
    temperature?: number
    humidity?: number
    rainfall?: number
  }
): Promise<PredictionResponse> {
  const formData = new FormData()
  
  if (imageBlobOrFile instanceof File) {
    formData.append('image', imageBlobOrFile, imageBlobOrFile.name)
  } else {
    formData.append('image', imageBlobOrFile, 'leaf_scan.jpg')
  }

  if (options?.crop) formData.append('crop', options.crop)
  if (options?.temperature !== undefined) formData.append('temperature', options.temperature.toString())
  if (options?.humidity !== undefined) formData.append('humidity', options.humidity.toString())
  if (options?.rainfall !== undefined) formData.append('rainfall', options.rainfall.toString())

  const headers: HeadersInit = {
    ...getAuthHeaders(),
  }

  const response = await fetch(`${API_BASE_URL}/api/prediction/analyze`, {
    method: 'POST',
    headers,
    body: formData,
  })

  if (!response.ok) {
    let errorDetail = 'Analysis request failed'
    try {
      const errJson = await response.json()
      errorDetail = errJson.detail || errorDetail
    } catch {
      errorDetail = response.statusText || errorDetail
    }
    throw new Error(errorDetail)
  }

  return response.json()
}

export const authApi = {
  async signup(name: string, email: string, password: string, location_name?: string, main_crop?: string): Promise<AuthResponse> {
    const res = await fetch(`${API_BASE_URL}/api/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, location_name, main_crop }),
    })
    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      throw new Error(err.detail || 'Sign up failed')
    }
    return res.json()
  },

  async login(email: string, password: string): Promise<AuthResponse> {
    const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      throw new Error(err.detail || 'Invalid email or password')
    }
    return res.json()
  },

  async getMe(): Promise<UserProfile> {
    const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
      headers: { ...getAuthHeaders() },
    })
    if (!res.ok) {
      throw new Error('Unauthorized')
    }
    return res.json()
  },

  async updateProfile(data: Partial<UserProfile>): Promise<UserProfile> {
    const res = await fetch(`${API_BASE_URL}/api/user/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      body: JSON.stringify(data),
    })
    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      throw new Error(err.detail || 'Failed to update profile')
    }
    return res.json()
  },
}

export const weatherApi = {
  async getCurrentWeather(lat?: number, lon?: number, location?: string): Promise<{ weather: WeatherData; alerts: WeatherAlertItem[] }> {
    const params = new URLSearchParams()
    if (lat !== undefined) params.append('lat', lat.toString())
    if (lon !== undefined) params.append('lon', lon.toString())
    if (location) params.append('location', location)

    const res = await fetch(`${API_BASE_URL}/api/weather/current?${params.toString()}`, {
      headers: { ...getAuthHeaders() },
    })
    if (!res.ok) {
      throw new Error('Failed to fetch weather forecast')
    }
    return res.json()
  },

  async getAlerts(): Promise<WeatherAlertItem[]> {
    const res = await fetch(`${API_BASE_URL}/api/weather/alerts`, {
      headers: { ...getAuthHeaders() },
    })
    if (!res.ok) {
      throw new Error('Failed to load farm alerts')
    }
    const data = await res.json()
    return data.alerts || []
  },

  async markAlertRead(alertId: string): Promise<void> {
    await fetch(`${API_BASE_URL}/api/weather/alerts/${alertId}/read`, {
      method: 'POST',
      headers: { ...getAuthHeaders() },
    })
  },

  async dismissAlert(alertId: string): Promise<void> {
    await fetch(`${API_BASE_URL}/api/weather/alerts/${alertId}/dismiss`, {
      method: 'POST',
      headers: { ...getAuthHeaders() },
    })
  },

  async getAlertsHistory(): Promise<WeatherAlertItem[]> {
    const res = await fetch(`${API_BASE_URL}/api/weather/alerts/history`, {
      headers: { ...getAuthHeaders() },
    })
    if (!res.ok) {
      throw new Error('Failed to load alert history')
    }
    const data = await res.json()
    return data.alerts || []
  },
}

export const historyApi = {
  async getHistory(search?: string, limit = 50, offset = 0): Promise<{ total: number; items: HistoryItem[] }> {
    const params = new URLSearchParams({ limit: limit.toString(), offset: offset.toString() })
    if (search) params.append('search', search)

    const res = await fetch(`${API_BASE_URL}/api/history?${params.toString()}`, {
      headers: { ...getAuthHeaders() },
    })
    if (!res.ok) {
      throw new Error('Failed to load history')
    }
    return res.json()
  },

  async getSingleScan(scanId: string): Promise<HistoryItem> {
    const res = await fetch(`${API_BASE_URL}/api/history/${scanId}`, {
      headers: { ...getAuthHeaders() },
    })
    if (!res.ok) {
      throw new Error('Scan record not found or access denied')
    }
    const data = await res.json()
    return data.scan
  },

  async deleteScan(scanId: string): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/api/history/${scanId}`, {
      method: 'DELETE',
      headers: { ...getAuthHeaders() },
    })
    if (!res.ok) {
      throw new Error('Failed to delete scan record')
    }
  },

  async clearAll(): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/api/history`, {
      method: 'DELETE',
      headers: { ...getAuthHeaders() },
    })
    if (!res.ok) {
      throw new Error('Failed to clear history')
    }
  },
}

export const chatApi = {
  async getConversations(): Promise<ConversationItem[]> {
    const res = await fetch(`${API_BASE_URL}/api/chat/conversations`, {
      headers: { ...getAuthHeaders() },
    })
    if (!res.ok) {
      throw new Error('Failed to load chat conversations')
    }
    const data = await res.json()
    return data.conversations
  },

  async createConversation(title?: string): Promise<ConversationItem> {
    const res = await fetch(`${API_BASE_URL}/api/chat/conversations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      body: JSON.stringify({ title: title || 'New Consultation' }),
    })
    if (!res.ok) {
      throw new Error('Failed to create conversation')
    }
    const data = await res.json()
    return data.conversation
  },

  async getMessages(convId: string): Promise<ChatMessageItem[]> {
    const res = await fetch(`${API_BASE_URL}/api/chat/conversations/${convId}/messages`, {
      headers: { ...getAuthHeaders() },
    })
    if (!res.ok) {
      throw new Error('Failed to load messages')
    }
    const data = await res.json()
    return data.messages
  },

  async sendMessage(
    convId: string,
    content: string,
    options?: { language?: string; image_url?: string }
  ): Promise<{ userMessage: ChatMessageItem; assistantMessage: ChatMessageItem }> {
    const res = await fetch(`${API_BASE_URL}/api/chat/conversations/${convId}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      body: JSON.stringify({
        content,
        language: options?.language || 'auto',
        image_url: options?.image_url,
      }),
    })
    if (!res.ok) {
      throw new Error('Failed to send message')
    }
    return res.json()
  },

  async deleteConversation(convId: string): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/api/chat/conversations/${convId}`, {
      method: 'DELETE',
      headers: { ...getAuthHeaders() },
    })
    if (!res.ok) {
      throw new Error('Failed to delete conversation')
    }
  },
}

export const fieldApi = {
  async analyzeAcre(
    imageBlobOrFile?: Blob | File,
    options?: {
      plot_name?: string
      crop?: string
      acreage?: number
      grid_type?: string
      user_lang?: string
    }
  ): Promise<AcreFieldScanResponse> {
    const formData = new FormData()
    if (imageBlobOrFile) {
      if (imageBlobOrFile instanceof File) {
        formData.append('image', imageBlobOrFile, imageBlobOrFile.name)
      } else {
        formData.append('image', imageBlobOrFile, 'field_canopy.jpg')
      }
    }

    if (options?.plot_name) formData.append('plot_name', options.plot_name)
    if (options?.crop) formData.append('crop', options.crop)
    if (options?.acreage !== undefined) formData.append('acreage', options.acreage.toString())
    if (options?.grid_type) formData.append('grid_type', options.grid_type)
    if (options?.user_lang) formData.append('user_lang', options.user_lang)

    const res = await fetch(`${API_BASE_URL}/api/field/analyze-acre`, {
      method: 'POST',
      headers: { ...getAuthHeaders() },
      body: formData,
    })

    if (!res.ok) {
      let errText = 'Failed to analyze field plot'
      try {
        const errJson = await res.json()
        errText = errJson.detail || errText
      } catch {
        errText = res.statusText || errText
      }
      throw new Error(errText)
    }

    return res.json()
  },

  async getHistory(): Promise<any[]> {
    const res = await fetch(`${API_BASE_URL}/api/field/history`, {
      headers: { ...getAuthHeaders() },
    })
    if (!res.ok) {
      throw new Error('Failed to load field scan history')
    }
    const data = await res.json()
    return data.history || []
  },

  async getSingleScan(scanId: string): Promise<AcreFieldScanResponse> {
    const res = await fetch(`${API_BASE_URL}/api/field/history/${scanId}`, {
      headers: { ...getAuthHeaders() },
    })
    if (!res.ok) {
      throw new Error('Failed to load field scan record')
    }
    const data = await res.json()
    return data.scan
  },

  async deleteScan(scanId: string): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/api/field/history/${scanId}`, {
      method: 'DELETE',
      headers: { ...getAuthHeaders() },
    })
    if (!res.ok) {
      throw new Error('Failed to delete field scan')
    }
  },

  async clearHistory(): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/api/field/history`, {
      method: 'DELETE',
      headers: { ...getAuthHeaders() },
    })
    if (!res.ok) {
      throw new Error('Failed to clear field history')
    }
  },
}

export const pestTrapApi = {
  async analyzeTrap(
    imageBlobOrFile?: Blob | File,
    options?: {
      trap_type?: string
      crop?: string
      user_lang?: string
    }
  ): Promise<PestTrapScanResponse> {
    const formData = new FormData()
    if (imageBlobOrFile) {
      if (imageBlobOrFile instanceof File) {
        formData.append('image', imageBlobOrFile, imageBlobOrFile.name)
      } else {
        formData.append('image', imageBlobOrFile, 'pest_trap.jpg')
      }
    }

    if (options?.trap_type) formData.append('trap_type', options.trap_type)
    if (options?.crop) formData.append('crop', options.crop)
    if (options?.user_lang) formData.append('user_lang', options.user_lang)

    const res = await fetch(`${API_BASE_URL}/api/pest-trap/analyze`, {
      method: 'POST',
      headers: { ...getAuthHeaders() },
      body: formData,
    })

    if (!res.ok) {
      let errText = 'Failed to analyze pest trap'
      try {
        const errJson = await res.json()
        errText = errJson.detail || errText
      } catch {
        errText = res.statusText || errText
      }
      throw new Error(errText)
    }

    return res.json()
  },
}

export const surveillanceApi = {
  async getSurveillanceDashboard(): Promise<StateSurveillanceData> {
    const res = await fetch(`${API_BASE_URL}/api/extension/surveillance-dashboard`, {
      headers: { ...getAuthHeaders() },
    })
    if (!res.ok) {
      throw new Error('Failed to load statewide surveillance dashboard')
    }
    const data = await res.json()
    return data.data
  },

  async referToKVK(data: {
    scan_id?: string
    crop: string
    suspected_disease: string
    severity_pct: number
    farmer_name?: string
    taluka?: string
    notes?: string
  }): Promise<{ success: boolean; ticket: KVKReferralTicket }> {
    const res = await fetch(`${API_BASE_URL}/api/extension/refer-kvk`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      body: JSON.stringify(data),
    })
    if (!res.ok) {
      let errText = 'Failed to generate KVK referral ticket'
      try {
        const errJson = await res.json()
        errText = errJson.detail || errText
      } catch {
        errText = res.statusText || errText
      }
      throw new Error(errText)
    }
    return res.json()
  },

  async broadcastAdvisory(data: {
    taluka: string
    crop: string
    advisory_message: string
    target_alert_level?: string
  }): Promise<AdvisoryBroadcastResponse> {
    const res = await fetch(`${API_BASE_URL}/api/extension/broadcast-advisory`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      body: JSON.stringify(data),
    })
    if (!res.ok) {
      let errText = 'Failed to broadcast advisory'
      try {
        const errJson = await res.json()
        errText = errJson.detail || errText
      } catch {
        errText = res.statusText || errText
      }
      throw new Error(errText)
    }
    return res.json()
  },
}

