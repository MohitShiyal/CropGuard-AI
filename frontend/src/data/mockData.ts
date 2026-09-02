export const mockPrediction = {
  success: true,

  scan_id: "CG-DEMO-001",

  prediction: {
    crop: "Tomato",
    disease: "Early Blight",
    confidence: 94.2,
  },

  severity: {
    level: "Moderate",
    affected_area_percent: 18.4,
  },

  risk: {
    level: "High",
    score: 78,
  },

  recommendation: {
    immediate_action:
      "Remove severely affected leaves and keep the surrounding area clean.",

    prevention:
      "Avoid overhead watering, maintain proper spacing between plants, and monitor the crop regularly.",
  },
};