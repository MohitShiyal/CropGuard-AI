export type RiskLevel = 'low' | 'moderate' | 'high' | 'critical'

export interface SeverityDetail {
  level: string
  affected_area_percent: number
  chlorosis_percent: number
  necrosis_percent: number
  healthy_foliage_percent: number
}

export interface PredictionDetail {
  crop: string
  disease: string
  confidence: number
  is_low_confidence?: boolean
}

export interface RiskDetail {
  level: string
  score: number
}

export interface RecommendationDetail {
  immediate_action: string
  organic_control: string
  prevention: string
  recovery: string
  symptoms?: string
}

export interface ImpactDetail {
  summary: string
  unmanaged_impact: string[]
  severity_context: string
  urgency: string
}

export interface PredictionResponse {
  success: boolean
  scan_id?: string
  image_url?: string
  impact?: ImpactDetail
  prediction: PredictionDetail
  severity: SeverityDetail
  risk: RiskDetail
  recommendation: RecommendationDetail
}

export interface UserProfile {
  id: string
  name: string
  email: string
  location_name?: string
  latitude?: number
  longitude?: number
  main_crop?: string
  crop_age_days?: number
  soil_type?: string
  irrigation_method?: string
  notifications_enabled?: boolean
  createdAt?: string
}

export interface AuthResponse {
  token: string
  user: UserProfile
}

export interface HistoryItem {
  id: string
  crop: string
  disease: string
  confidence: number
  risk: string
  riskScore: number
  severity: string
  affectedArea: number
  chlorosis?: number
  necrosis?: number
  healthyFoliage?: number
  image: string
  createdAt: number
  symptoms?: string
  treatment?: string
  organicControl?: string
  prevention?: string
  recovery?: string
  healthy: boolean
}

export interface ConversationItem {
  id: string
  title: string
  createdAt?: string
  updatedAt?: string
  messageCount?: number
}

export interface ChatMessageItem {
  id: string
  role: 'user' | 'assistant'
  content: string
  language?: string
  image?: string
  createdAt: number
}

export interface WeatherCurrent {
  temperature: number
  feels_like: number
  humidity: number
  rainfall_mm: number
  rain_probability: number
  wind_speed: number
  wind_direction: number
  uv_index: number
  cloud_cover: number
  condition: string
  condition_hindi?: string
  icon: string
  weather_code: number
  location: string
  updated_at: string
}

export interface WeatherForecastDay {
  date: string
  day: string
  temp_max: number
  temp_min: number
  rain_chance: number
  rainfall_mm: number
  wind_max: number
  condition: string
  condition_hindi?: string
  icon: string
}

export interface WeatherData {
  success: boolean
  location: string
  latitude: number
  longitude: number
  current: WeatherCurrent
  forecast: WeatherForecastDay[]
}

export interface WeatherAlertItem {
  id: string
  alertType: string
  severity: 'high' | 'important' | 'advisory' | 'normal'
  title: string
  description: string
  recommendation: string
  weatherEvent?: string
  forecastTime?: string
  isRead?: boolean
  isDismissed?: boolean
  createdAt?: number
}
