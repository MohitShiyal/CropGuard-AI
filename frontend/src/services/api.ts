import type { PredictionResponse } from "../types/prediction";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export async function analyzeCrop(
  image: File
): Promise<PredictionResponse> {
  const formData = new FormData();

  formData.append("image", image);

  const response = await fetch(
    `${API_BASE_URL}/api/prediction/analyze`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error(
      `Analysis failed: ${response.status}`
    );
  }

  return response.json();
}