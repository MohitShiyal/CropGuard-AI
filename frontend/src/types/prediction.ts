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


export interface AcreZoneDetail {
  id: string
  row: number
  col: number
  name: string
  short_name: string
  acreage: number
  health_score: number
  status: 'healthy' | 'vulnerable' | 'hotspot'
  severity_pct: number
  chlorosis_pct: number
  necrosis_pct: number
  canopy_coverage_pct: number
  dominant_issue: string
  recommended_action: string
  spectral?: {
    ndvi_proxy_score?: number
    exg_vigour?: number
    vari_index?: number
    gli_chlorophyll?: number
    cwsi_water_stress?: number
    thermal_temp_c?: number
    [key: string]: any
  }
  ipm?: {
    tier?: string
    phi_days?: number
    bio_control?: string
    chemical_control?: string
    dosage_per_acre?: string
    honeybee_safety?: string
    [key: string]: any
  }
}

export interface AcrePrecisionSavings {
  blanket_spray_cost_inr: number
  targeted_spray_cost_inr: number
  money_saved_inr: number
  chemical_reduction_pct: number
  water_saved_liters: number
  eco_safety_tier: string
}

export interface AcreFieldScanResponse {
  id: string
  plot_name: string
  crop: string
  total_acreage: number
  grid_type: string
  overall_health_score: number
  field_status: string
  image_url?: string
  summary: {
    healthy_zones: number
    vulnerable_zones: number
    hotspot_zones: number
    healthy_acreage: number
    affected_acreage: number
  }
  precision_savings: AcrePrecisionSavings
  zones: AcreZoneDetail[]
  advisory: {
    en: { title: string; description: string }
    hi: { title: string; description: string }
    mr: { title: string; description: string }
    voice_text: string
  }
}

export interface PestTrapScanResponse {
  id: string
  trap_type: string
  crop: string
  estimated_pest_count: number
  etl_threshold: number
  exceeded_etl: boolean
  severity: string
  primary_pest_identified: string
  ipm_prescription: string
  trap_density_score: number
  image_url?: string
}

export interface KVKInfo {
  id: string
  name: string
  district: string
  talukas: string[]
  specialization: string
  expert_contact: string
  email: string
}

export interface KVKFollowUpStep {
  day: string
  title: string
  status: 'COMPLETED' | 'IN_PROGRESS' | 'PENDING'
}

export interface KVKReferralTicket {
  ticket_id: string
  created_at: string
  status: string
  farmer_name: string
  crop: string
  suspected_disease: string
  severity_pct: number
  assigned_kvk: KVKInfo
  tracking_url: string
  follow_up_schedule: KVKFollowUpStep[]
}

export interface TalukaCluster {
  id: string
  taluka: string
  district: string
  crop: string
  acreage_scanned: number
  risk_level: string
  dominant_issue: string
  active_hotspots: number
  farmers_count: number
  chemical_saved_kg: number
  total_rupees_saved: number
  weather_trigger: string
}

export interface StatewideMetrics {
  total_acres_monitored: number
  total_farmers_covered: number
  total_pesticide_reduced_kg: number
  total_economic_savings_inr: number
  active_kvk_diagnostic_nodes: number
  surveillance_alert_tier: string
}

export interface StateSurveillanceData {
  state: string
  department: string
  statewide_metrics: StatewideMetrics
  taluka_clusters: TalukaCluster[]
  kvk_network: KVKInfo[]
}

export interface AdvisoryBroadcastResponse {
  success: boolean
  broadcast_id: string
  taluka: string
  crop: string
  delivered_sms_count: number
  status: string
  message: string
}

