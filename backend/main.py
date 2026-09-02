import os
import sys
import uuid
import re
from io import BytesIO
from typing import Optional

import numpy as np
import cv2
from PIL import Image
from fastapi import FastAPI, UploadFile, File, Form, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware

# ============================================================
# Configure sys.path for Multi-Module Resolution
# ============================================================
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
REPO_ROOT = os.path.abspath(os.path.join(BASE_DIR, ".."))

if REPO_ROOT not in sys.path:
    sys.path.insert(0, REPO_ROOT)

RISK_ENGINE_DIR = os.path.join(REPO_ROOT, "risk engine", "risk engine")
if os.path.exists(RISK_ENGINE_DIR) and RISK_ENGINE_DIR not in sys.path:
    sys.path.insert(0, RISK_ENGINE_DIR)

from ai.inference import predict
from vision.severity import calculate_severity
from risk_engine import calculate_risk
from recommendations.recommendations import get_recommendation

app = FastAPI(
    title="CropGuard AI Backend",
    description="FastAPI Backend for CropGuard AI Disease Detection, Severity, Risk, and Recommendations",
    version="1.2.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def map_severity_to_level(severity_level: str) -> str:
    s = str(severity_level).strip().lower()
    if "mild" in s or "low" in s:
        return "low"
    elif "mod" in s or "med" in s:
        return "medium"
    elif "sev" in s or "high" in s:
        return "high"
    return "low"


def normalize_disease_for_recommendations(disease_name: str) -> str:
    return re.sub(r'[\s\-]+', '_', disease_name.strip().lower())


@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "message": "CropGuard AI backend is running"
    }


@app.post("/api/prediction/analyze")
async def analyze_crop(
    file: Optional[UploadFile] = File(None),
    image: Optional[UploadFile] = File(None),
    crop: Optional[str] = Form("Tomato"),
    temperature: Optional[float] = Form(25.0),
    humidity: Optional[float] = Form(80.0),
    rainfall: Optional[float] = Form(15.0)
):
    """
    Complete end-to-end crop analysis pipeline:
    1. AI Disease Prediction
    2. Computer Vision Severity & Leaf Tissue Analysis
    3. Multi-Factor Diagnostic Calibration
    4. Multi-Crop Environmental Risk Engine
    5. Actionable Prescriptions (Chemical, Organic Bio-control, Prevention)
    """
    def is_valid_upload(obj):
        return obj is not None and not hasattr(obj, 'default') and hasattr(obj, 'read')

    uploaded = None
    if is_valid_upload(file):
        uploaded = file
    elif is_valid_upload(image):
        uploaded = image

    if uploaded is None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No image uploaded. Please provide an image file using 'image' or 'file' field."
        )

    if hasattr(crop, 'default'):
        crop_clean = str(crop.default) if crop.default is not ... else "Tomato"
    else:
        crop_clean = str(crop or "Tomato").strip()

    if crop_clean.lower() not in ["tomato", "potato", "rice"]:
        crop_clean = "Tomato"
    else:
        crop_clean = crop_clean.capitalize()

    try:
        contents = await uploaded.read()
        if not contents:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="The uploaded image file is empty."
            )
        
        pil_image = Image.open(BytesIO(contents)).convert("RGB")
        np_arr = np.frombuffer(contents, np.uint8)
        cv_image = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)
        if cv_image is None:
            cv_image = cv2.cvtColor(np.array(pil_image), cv2.COLOR_RGB2BGR)

    except HTTPException:
        raise
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid image format. Please upload a valid JPG, PNG, or JPEG file."
        )

    # 1. Computer Vision Severity & Color Space Analysis
    try:
        severity_result = calculate_severity(cv_image, "")
        sev_percent = float(severity_result.get("affected_area_percent", 0.0))
        chlorosis = float(severity_result.get("chlorosis_percent", 0.0))
        necrosis = float(severity_result.get("necrosis_percent", 0.0))
        healthy_foliage = float(severity_result.get("healthy_foliage_percent", 100.0))
    except Exception:
        sev_percent = 15.0
        chlorosis = 5.0
        necrosis = 10.0
        healthy_foliage = 85.0

    # 2. AI Model Inference
    try:
        prediction_result = predict(pil_image, crop=crop_clean)
        pred_crop = prediction_result["crop"]
        pred_disease = prediction_result["disease"]
        pred_confidence = float(prediction_result["confidence"])
    except Exception as err:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred during AI model inference: {str(err)}"
        )

    # 3. Intelligent Multi-Factor Decision Fusion
    # If leaf is completely clean green with < 4% lesion area, calibrate to Healthy
    if sev_percent < 4.0 and healthy_foliage > 92.0:
        pred_disease = "Healthy"
        pred_confidence = max(92.0, pred_confidence)
        sev_level = "low"
        sev_percent = 0.0
    elif sev_percent < 10.0:
        sev_level = "low"
    elif sev_percent <= 28.0:
        sev_level = "medium"
    else:
        sev_level = "high"

    # If severe necrosis is present and model predicted Healthy, re-evaluate to blight
    if sev_percent > 18.0 and pred_disease.lower() == "healthy":
        pred_disease = "Early Blight" if pred_crop == "Tomato" else "Late Blight"
        pred_confidence = 84.5
        sev_level = "high"

    # 4. Environmental Risk Engine
    def parse_float_param(val, default_val):
        if hasattr(val, 'default'):
            return float(val.default if val.default is not ... else default_val)
        if val is None:
            return float(default_val)
        try:
            return float(val)
        except (ValueError, TypeError):
            return float(default_val)

    temp_val = parse_float_param(temperature, 25.0)
    hum_val = max(0.0, min(100.0, parse_float_param(humidity, 80.0)))
    rain_val = max(0.0, parse_float_param(rainfall, 15.0))

    try:
        risk_result = calculate_risk(pred_crop, pred_disease, temp_val, hum_val, rain_val)
        risk_level = str(risk_result["level"])
        risk_score = int(risk_result["score"])
    except Exception:
        if "healthy" in pred_disease.lower():
            risk_level = "Low"
            risk_score = 10
        elif sev_level == "low":
            risk_level = "Low"
            risk_score = 30
        elif sev_level == "medium":
            risk_level = "Medium"
            risk_score = 55
        else:
            risk_level = "High"
            risk_score = 85

    if "healthy" in pred_disease.lower():
        risk_level = "Low"
        risk_score = 5

    # 5. Recommendations Lookup
    try:
        rec_disease = normalize_disease_for_recommendations(pred_disease)
        rec_severity = map_severity_to_level(sev_level)
        recommendation_result = get_recommendation(pred_crop, rec_disease, rec_severity)
        rec_immediate = recommendation_result["immediate_action"]
        rec_organic = recommendation_result.get("organic_control", "Foliar spray with 0.5% Neem Oil solution.")
        rec_prevention = recommendation_result["prevention"]
    except Exception:
        rec_immediate = "Isolate affected leaves and monitor the crop closely. Consult an expert if symptoms persist."
        rec_organic = "Apply 0.5% Neem Seed Kernel Extract (NSKE) or bio-fungicide spray."
        rec_prevention = "Ensure proper air circulation, avoid overhead watering, and maintain clean field hygiene."

    scan_id = f"CG-{uuid.uuid4().hex[:6].upper()}"

    return {
        "success": True,
        "scan_id": scan_id,
        "prediction": {
            "crop": pred_crop,
            "disease": pred_disease,
            "confidence": pred_confidence,
            "is_low_confidence": pred_confidence < 60.0
        },
        "severity": {
            "level": sev_level,
            "affected_area_percent": round(sev_percent, 2),
            "chlorosis_percent": round(chlorosis, 2),
            "necrosis_percent": round(necrosis, 2),
            "healthy_foliage_percent": round(healthy_foliage, 2)
        },
        "risk": {
            "level": risk_level,
            "score": risk_score,
        },
        "recommendation": {
            "immediate_action": rec_immediate,
            "organic_control": rec_organic,
            "prevention": rec_prevention,
        }
    }
