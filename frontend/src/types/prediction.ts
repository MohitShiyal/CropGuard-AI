export interface PredictionResult {
  crop: string
  disease: string
  confidence: number
  is_low_confidence?: boolean
}

export interface SeverityResult {
  level: string
  affected_area_percent: number
  chlorosis_percent?: number
  necrosis_percent?: number
  healthy_foliage_percent?: number
}

export interface RiskResult {
  level: string
  score: number
}

export interface RecommendationResult {
  immediate_action: string | string[]
  organic_control?: string | string[]
  prevention: string | string[]
}

export interface PredictionResponse {
  success: boolean
  scan_id: string
  prediction: PredictionResult
  severity: SeverityResult
  risk: RiskResult
  recommendation: RecommendationResult
}
