import os
import torch
from torchvision import models, transforms
from PIL import Image

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

TOMATO_MODEL_PATH = os.path.join(BASE_DIR, "cropguard_resnet18.pth")
POTATO_MODEL_PATH = os.path.join(BASE_DIR, "potato_resnet18.pth")
RICE_MODEL_PATH = os.path.join(BASE_DIR, "rice_resnet18.pth")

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

RICE_CLASSES = [
    "Brown Spot",
    "Healthy",
    "Hispa",
    "Leaf Blast"
]

transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor()
])

def load_model(model_path, num_classes):
    model = models.resnet18(weights=None)
    model.fc = torch.nn.Linear(model.fc.in_features, num_classes)
    if os.path.exists(model_path):
        model.load_state_dict(
            torch.load(model_path, map_location="cpu", weights_only=False)
        )
    model.eval()
    return model

tomato_model = load_model(TOMATO_MODEL_PATH, len(TOMATO_CLASSES))
potato_model = load_model(POTATO_MODEL_PATH, len(POTATO_CLASSES))
rice_model = load_model(RICE_MODEL_PATH, len(RICE_CLASSES))

def predict(image, crop="Tomato"):
    """
    Perform disease classification on a crop image using ResNet-18.
    """
    if not isinstance(image, Image.Image):
        image = Image.open(image)

    image = image.convert("RGB")
    image_tensor = transform(image).unsqueeze(0)

    crop_lower = str(crop).strip().lower()

    if crop_lower in ["tomato", "tamatar", "tomat"]:
        model = tomato_model
        classes = TOMATO_CLASSES
        crop_name = "Tomato"
    elif crop_lower in ["potato", "aloo", "batata"]:
        model = potato_model
        classes = POTATO_CLASSES
        crop_name = "Potato"
    elif crop_lower in ["rice", "dhan", "chawal", "bhaat"]:
        model = rice_model
        classes = RICE_CLASSES
        crop_name = "Rice"
    else:
        model = tomato_model
        classes = TOMATO_CLASSES
        crop_name = "Tomato"

    with torch.no_grad():
        outputs = model(image_tensor)
        probabilities = torch.softmax(outputs, dim=1)
        confidence, predicted = torch.max(probabilities, dim=1)

    disease = classes[predicted.item()]
    conf_score = round(confidence.item() * 100, 2)

    return {
        "crop": crop_name,
        "disease": disease,
        "confidence": conf_score,
        "is_low_confidence": conf_score < 60.0
    }
