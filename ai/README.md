# AI Module — CropGuard AI

The AI/ML module provides deep learning-based crop disease classification for the CropGuard AI platform.

---

## 1. Supported Crops & Disease Classes

### 🍅 Tomato (10 Classes)
- Bacterial Spot
- Early Blight
- Healthy
- Late Blight
- Leaf Mold
- Mosaic Virus
- Septoria Leaf Spot
- Target Spot
- Two-Spotted Spider Mite
- Yellow Leaf Curl Virus

### 🥔 Potato (3 Classes)
- Early Blight
- Late Blight
- Healthy

### 🌾 Rice (4 Classes)
- Brown Spot
- Healthy
- Hispa
- Leaf Blast

---

## 2. Model Architecture & Artifacts

All models use **ResNet18** transfer learning with cross-entropy classification:

| Crop | Model Artifact | Classes | Validation Accuracy | Test Accuracy | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Tomato** | `ai/cropguard_resnet18.pth` | 10 | **90.28%** | **89.39%** | Production Ready |
| **Potato** | `ai/potato_resnet18.pth` | 3 | **96.75%** | — | Production Ready |
| **Rice** | `ai/rice_resnet18.pth` | 4 | **54.18%** | — | MVP Baseline (Known limitation) |

> **Note on Rice**: Rice classification is at 54.18% validation accuracy for the 7-day hackathon MVP baseline.

---

## 3. Installation

Install required dependencies:

```bash
pip install -r requirements.txt
```

### Dependencies (`requirements.txt`):
- `torch`
- `torchvision`
- `Pillow`

---

## 4. Usage & Integration

The module exposes a simple, backend-friendly `predict(image, crop)` interface:

```python
from ai.inference import predict

# Predict Tomato disease
result = predict("path/to/tomato_leaf.jpg", crop="Tomato")
print(result)

# Predict Potato disease
result = predict("path/to/potato_leaf.jpg", crop="Potato")
print(result)

# Predict Rice disease
result = predict("path/to/rice_leaf.jpg", crop="Rice")
print(result)
```

The function accepts either a **file path (str)** or a **PIL Image instance**.

---

## 5. Output Format Contract

```json
{
    "crop": "Tomato",
    "disease": "Early Blight",
    "confidence": 99.36
}
```

- `crop` (*str*): The analyzed crop name (`"Tomato"`, `"Potato"`, `"Rice"`).
- `disease` (*str*): The predicted disease name or `"Healthy"`.
- `confidence` (*float*): The model's prediction confidence percentage (0.0 to 100.0, rounded to 2 decimal places).
