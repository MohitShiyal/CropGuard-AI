import type { PredictionResponse } from "../types/prediction";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export interface AnalyzeCropOptions {
  crop?: string;
  temperature?: number;
  humidity?: number;
  rainfall?: number;
}

export async function analyzeCrop(
  image: File | Blob,
  options: AnalyzeCropOptions = {}
): Promise<PredictionResponse> {
  const formData = new FormData();

  formData.append("image", image);
  formData.append("file", image);
  if (options.crop) {
    formData.append("crop", options.crop);
  }
  if (options.temperature !== undefined) {
    formData.append("temperature", options.temperature.toString());
  }
  if (options.humidity !== undefined) {
    formData.append("humidity", options.humidity.toString());
  }
  if (options.rainfall !== undefined) {
    formData.append("rainfall", options.rainfall.toString());
  }

  const response = await fetch(
    `${API_BASE_URL}/api/prediction/analyze`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    const message = errorData?.detail || `Analysis failed with status ${response.status}`;
    throw new Error(message);
  }

  return response.json();
}