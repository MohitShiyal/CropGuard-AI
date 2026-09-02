export interface PredictionResponse {
  success: boolean;

  scan_id: string;

  prediction: {
    crop: string;
    disease: string;
    confidence: number;
  };

  severity: {
    level: string;
    affected_area_percent: number;
  };

  risk: {
    level: string;
    score: number;
  };

  recommendation: {
    immediate_action: string;
    prevention: string;
  };
}