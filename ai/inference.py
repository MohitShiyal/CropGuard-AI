import torch
from torchvision import models, transforms
from PIL import Image

# --------------------------------
# 1. Class names
# --------------------------------

CLASSES = [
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

# --------------------------------
# 2. Create ResNet18 architecture
# --------------------------------

model = models.resnet18(weights=None)

model.fc = torch.nn.Linear(
    model.fc.in_features,
    10
)

# --------------------------------
# 3. Load trained CropGuard model
# --------------------------------

model.load_state_dict(
    torch.load(
    "cropguard_resnet18.pth",
    map_location="cpu"
)
)

model.eval()

# --------------------------------
# 4. Image preprocessing
# --------------------------------

transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor()
])

# --------------------------------
# 5. Prediction function
# --------------------------------

def predict(image):

    # Accept either an image path
    # or a PIL Image
    if not isinstance(image, Image.Image):
        image = Image.open(image)

    # Ensure RGB format
    image = image.convert("RGB")

    # Convert image to tensor
    image_tensor = transform(image).unsqueeze(0)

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

    # Get disease name
    disease = CLASSES[predicted.item()]

    # Return backend-friendly result
    return {
        "crop": "Tomato",
        "disease": disease,
        "confidence": round(
            confidence.item() * 100,
            2
        )
    }