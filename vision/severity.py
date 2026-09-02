import cv2
import numpy as np

def calculate_severity(image, prediction=""):
    """
    Calculates crop disease severity with lighting-invariant CLAHE equalization.
    Returns percentage of affected area and granular leaf tissue health breakdown.
    """
    if isinstance(image, str):
        image = cv2.imread(image)

    if image is None:
        raise ValueError("Image could not be loaded for severity analysis.")

    # Apply CLAHE to Value channel to handle harsh sunlight & shadows
    hsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)
    h, s, v = cv2.split(hsv)
    clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
    v_eq = clahe.apply(v)
    hsv_eq = cv2.merge([h, s, v_eq])

    # Green healthy foliage mask
    green = cv2.inRange(
        hsv_eq,
        np.array([25, 35, 35]),
        np.array([95, 255, 255])
    )

    # Yellow chlorosis mask
    yellow = cv2.inRange(
        hsv_eq,
        np.array([15, 45, 45]),
        np.array([35, 255, 255])
    )

    # Brown / necrotic lesion mask
    brown = cv2.inRange(
        hsv_eq,
        np.array([5, 25, 20]),
        np.array([25, 255, 190])
    )

    # Combined leaf mask with morphological cleanup
    leaf_mask = cv2.bitwise_or(green, cv2.bitwise_or(yellow, brown))
    kernel = np.ones((5, 5), np.uint8)
    leaf_mask = cv2.morphologyEx(leaf_mask, cv2.MORPH_OPEN, kernel)
    leaf_mask = cv2.morphologyEx(leaf_mask, cv2.MORPH_CLOSE, kernel)

    affected_mask = cv2.bitwise_and(cv2.bitwise_or(yellow, brown), leaf_mask)
    affected_mask = cv2.morphologyEx(affected_mask, cv2.MORPH_OPEN, kernel)

    leaf_pixels = cv2.countNonZero(leaf_mask)
    affected_pixels = cv2.countNonZero(affected_mask)
    yellow_pixels = cv2.countNonZero(cv2.bitwise_and(yellow, leaf_mask))
    brown_pixels = cv2.countNonZero(cv2.bitwise_and(brown, leaf_mask))

    if leaf_pixels == 0:
        affected_area_percent = 0.0
        chlorosis_percent = 0.0
        necrosis_percent = 0.0
    else:
        affected_area_percent = (affected_pixels / leaf_pixels) * 100.0
        chlorosis_percent = (yellow_pixels / leaf_pixels) * 100.0
        necrosis_percent = (brown_pixels / leaf_pixels) * 100.0

    affected_area_percent = max(0.0, min(100.0, affected_area_percent))
    chlorosis_percent = max(0.0, min(100.0, chlorosis_percent))
    necrosis_percent = max(0.0, min(100.0, necrosis_percent))

    pred_lower = str(prediction).lower()
    is_healthy = any(w in pred_lower for w in ["healthy", "normal", "no disease"])

    if is_healthy:
        level = "low"
        affected_area_percent = 0.0
    elif affected_area_percent < 10.0:
        level = "low"
    elif affected_area_percent <= 30.0:
        level = "medium"
    else:
        level = "high"

    return {
        "level": level,
        "affected_area_percent": round(affected_area_percent, 2),
        "chlorosis_percent": round(chlorosis_percent, 2),
        "necrosis_percent": round(necrosis_percent, 2),
        "healthy_foliage_percent": round(max(0.0, 100.0 - affected_area_percent), 2)
    }
