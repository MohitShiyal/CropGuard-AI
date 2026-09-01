import io
from io import BytesIO
from PIL import Image
from fastapi import FastAPI, UploadFile, File, Form, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware

from ai.inference import predict

app = FastAPI(
    title="CropGuard AI Backend",
    description="FastAPI Backend for CropGuard AI Disease Detection and Analysis",
    version="1.0.0"
)

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "message": "CropGuard AI backend is running"
    }


@app.post("/api/prediction/analyze")
async def analyze_crop(
    file: UploadFile = File(...),
    crop: str = Form("Tomato")
):
    """
    Analyze an uploaded crop leaf image and detect disease using the AI module.

    Parameters:
        file (UploadFile): The uploaded leaf image file.
        crop (str): The selected crop ("Tomato", "Potato", or "Rice"). Default is "Tomato".

    Returns:
        JSON: {
            "success": True,
            "crop": "Tomato",
            "disease": "Early Blight",
            "confidence": 99.36,
            "filename": "leaf.jpg"
        }
    """
    # 1. Validate crop parameter
    crop_clean = crop.strip()
    if crop_clean.lower() not in ["tomato", "potato", "rice"]:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Unsupported crop '{crop}'. Supported crops are 'Tomato', 'Potato', and 'Rice'."
        )

    # 2. Read and validate uploaded file
    try:
        contents = await file.read()
        if not contents:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="The uploaded image file is empty."
            )
        
        # Load in-memory PIL Image
        image = Image.open(BytesIO(contents))
        image.load()  # Verify image can be decoded
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid image format. Please upload a valid JPG, PNG, or JPEG file."
        )

    # 3. Perform AI Inference
    try:
        prediction_result = predict(image, crop=crop_clean)
    except ValueError as val_err:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(val_err)
        )
    except Exception as err:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An error occurred during AI model inference."
        )

    # 4. Return structured response
    return {
        "success": True,
        "crop": prediction_result["crop"],
        "disease": prediction_result["disease"],
        "confidence": prediction_result["confidence"],
        "filename": file.filename
    }
