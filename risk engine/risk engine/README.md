# CropGuard AI — Risk Engine

The Risk Engine estimates the environmental risk associated with a
predicted crop disease or pest.

It takes the crop, predicted disease, temperature, humidity, and
rainfall as inputs and returns a risk level and numerical risk score.

## Supported Crop

Currently supported:

- Tomato

## Supported Diseases / Conditions

The Risk Engine currently supports the 10 Tomato classes used by the
ML model:

1. Bacterial Spot
2. Early Blight
3. Healthy
4. Late Blight
5. Leaf Mold
6. Mosaic Virus
7. Septoria Leaf Spot
8. Target Spot
9. Two-Spotted Spider Mite
10. Yellow Leaf Curl Virus

## Main Function

```python
calculate_risk(crop, disease, temperature, humidity, rainfall)