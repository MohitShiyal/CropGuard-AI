import os
import torch
from torchvision import models, transforms
from PIL import Image


# ============================================================
# Paths
# ============================================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

TOMATO_MODEL_PATH = os.path.join(
    BASE_DIR,
    "cropguard_resnet18.pth"
)

POTATO_MODEL_PATH = os.path.join(
    BASE_DIR,
    "potato_resnet18.pth"
)


# ============================================================
# Class names
# ============================================================

TOMATO_CLASSES = [
    "Bacterial Spot",
    "Early Blight",
    "Healthy",
    "Late Blight",
    "Leaf Mold",
    "Mosaic Virus",
    "Septoria Leaf Spot",
    "Target Spot",
    "Two-Spotted Spider Mite",
    "Yellow Leaf Curl Virus"
]

POTATO_CLASSES = [
    "Early Blight",
    "Late Blight",
    "Healthy"
]


# ============================================================
# Image preprocessing
# ============================================================

transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor()
])


# ============================================================
# Model loader
# ============================================================

def load_model(model_path, num_classes):
    model = models.resnet18(weights=None)

    model.fc = torch.nn.Linear(
        model.fc.in_features,
        num_classes
    )

    model.load_state_dict(
        torch.load(
            model_path,
            map_location="cpu"
        )
    )

    model.eval()

    return model


# ============================================================
# Load models
# ============================================================

tomato_model = load_model(
    TOMATO_MODEL_PATH,
    len(TOMATO_CLASSES)
)

potato_model = load_model(
    POTATO_MODEL_PATH,
    len(POTATO_CLASSES)
)


# ============================================================
# Prediction function
# ============================================================

def predict(image, crop="Tomato"):

    # Accept file path or PIL Image
    if not isinstance(image, Image.Image):
        image = Image.open(image)

    image = image.convert("RGB")

    image_tensor = transform(image).unsqueeze(0)

    # Select model
    if crop.lower() == "tomato":

        model = tomato_model
        classes = TOMATO_CLASSES
        crop_name = "Tomato"

    elif crop.lower() == "potato":

        model = potato_model
        classes = POTATO_CLASSES
        crop_name = "Potato"

    else:

        raise ValueError(
            "Unsupported crop. Use 'Tomato' or 'Potato'."
        )

    # Prediction
    with torch.no_grad():

        outputs = model(image_tensor)

        probabilities = torch.softmax(
            outputs,
            dim=1
        )

        confidence, predicted = torch.max(
            probabilities,
            dim=1
        )

    disease = classes[predicted.item()]

    return {
        "crop": crop_name,
        "disease": disease,
        "confidence": round(
            confidence.item() * 100,
            2
        )
    }