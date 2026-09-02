import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { analyzeCrop } from "../services/api";
import { mockPrediction } from "../data/mockData";

export default function CropScan() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState("");

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    setError("");
    setImage(file);

    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);
  }

  function openFilePicker() {
    fileInputRef.current?.click();
  }

  async function handleAnalyze() {
    if (!image) {
      setError("Please upload a crop image first.");
      return;
    }

    setError("");
    setIsAnalyzing(true);

    try {
      /*
       * Try the real FastAPI backend first.
       */

      const result = await analyzeCrop(image);

      /*
       * Save the result for the Result page.
       */

      sessionStorage.setItem(
        "cropguard-result",
        JSON.stringify(result)
      );

      /*
       * Save scan to history.
       */

      saveScanToHistory(result);

      navigate("/result");

    } catch (error) {
      /*
       * Backend is not available yet.
       * Use mock data so the demo still works.
       */

      console.log(
        "Backend unavailable. Using mock result.",
        error
      );

      sessionStorage.setItem(
        "cropguard-result",
        JSON.stringify(mockPrediction)
      );

      saveScanToHistory(mockPrediction);

      navigate("/result");

    } finally {
      setIsAnalyzing(false);
    }
  }

  function saveScanToHistory(result: any) {
    const existingHistory =
      localStorage.getItem("cropguard-history");

    const history = existingHistory
      ? JSON.parse(existingHistory)
      : [];

    const updatedHistory = [
      result,
      ...history.filter(
        (scan: any) =>
          scan.scan_id !== result.scan_id
      ),
    ];

    localStorage.setItem(
      "cropguard-history",
      JSON.stringify(updatedHistory)
    );
  }

  return (
    <div className="page scan-page">

      <div className="page-heading">

        <p className="eyebrow">
          CROP SCANNER
        </p>

        <h1>
          Scan Your Crop
        </h1>

        <p>
          Upload a clear photo of an affected
          leaf, plant or crop.
        </p>

      </div>


      <div className="scan-container">

        {!preview ? (

          <button
            type="button"
            className="upload-area"
            onClick={openFilePicker}
          >

            <div className="upload-icon">
              📷
            </div>

            <h2>
              Upload Crop Image
            </h2>

            <p>
              Tap here to choose a photo
              from your device
            </p>

            <span>
              JPG, JPEG or PNG
            </span>

          </button>

        ) : (

          <div className="preview-container">

            <img
              src={preview}
              alt="Selected crop"
              className="crop-preview"
            />

            <button
              type="button"
              className="change-image"
              onClick={openFilePicker}
              disabled={isAnalyzing}
            >
              🔄 Change Image
            </button>

          </div>

        )}


        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileChange}
          hidden
        />


        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}


        <button
          type="button"
          className="primary-button full-width"
          onClick={handleAnalyze}
          disabled={!image || isAnalyzing}
        >

          {isAnalyzing ? (
            <>🔬 Analyzing...</>
          ) : (
            <>🔬 Analyze Crop</>
          )}

        </button>

      </div>


      <div className="scan-tips">

        <h3>
          📸 Tips for a better result
        </h3>

        <ul>

          <li>
            Use good natural lighting
          </li>

          <li>
            Keep the affected leaf clearly visible
          </li>

          <li>
            Avoid blurry photos
          </li>

          <li>
            Take the photo close to the affected area
          </li>

        </ul>

      </div>

    </div>
  );
}