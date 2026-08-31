from fastapi import FastAPI, UploadFile, File

app = FastAPI(title="CropGuard AI")


@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "message": "CropGuard AI backend is running"
    }


@app.post("/api/prediction/analyze")
async def analyze_crop(file: UploadFile = File(...)):
    return {
        "success": True,
        "message": "Image received successfully",
        "filename": file.filename
    }

