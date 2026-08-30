import cv2
import numpy as np


def calculate_severity(image, prediction):
    """
    Prototype crop disease severity estimation.

    image:
        OpenCV image (NumPy array) OR image file path.

    prediction:
        Disease name predicted by the ML model.

    Returns:
        {
            "level": "Mild/Moderate/Severe",
            "affected_area_percent": number
        }
    """

    # Load image if a file path is provided
    if isinstance(image, str):
        image = cv2.imread(image)

    if image is None:
        raise ValueError("Image could not be loaded.")

    # Convert image to HSV
    hsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)

    # Detect green leaf regions
    green = cv2.inRange(
        hsv,
        np.array([25, 40, 40]),
        np.array([95, 255, 255])
    )

    # Detect yellow regions
    yellow = cv2.inRange(
        hsv,
        np.array([15, 50, 50]),
        np.array([40, 255, 255])
    )

    # Detect brown/dry regions
    brown = cv2.inRange(
        hsv,
        np.array([5, 30, 20]),
        np.array([25, 255, 180])
    )

    # Combine leaf regions
    leaf_mask = cv2.bitwise_or(green, yellow)
    leaf_mask = cv2.bitwise_or(leaf_mask, brown)

    # Remove small noise
    kernel = np.ones((5, 5), np.uint8)

    leaf_mask = cv2.morphologyEx(
        leaf_mask,
        cv2.MORPH_OPEN,
        kernel
    )

    leaf_mask = cv2.morphologyEx(
        leaf_mask,
        cv2.MORPH_CLOSE,
        kernel
    )

    # Detect possible affected regions
    affected_mask = cv2.bitwise_or(
        yellow,
        brown
    )

    # Keep affected regions inside leaf region
    affected_mask = cv2.bitwise_and(
        affected_mask,
        leaf_mask
    )

    # Remove small noise
    affected_mask = cv2.morphologyEx(
        affected_mask,
        cv2.MORPH_OPEN,
        kernel
    )

    # Calculate affected percentage
    leaf_pixels = cv2.countNonZero(leaf_mask)
    affected_pixels = cv2.countNonZero(affected_mask)

    if leaf_pixels == 0:
        affected_area_percent = 0.0
    else:
        affected_area_percent = (
            affected_pixels / leaf_pixels
        ) * 100

    # Keep percentage between 0 and 100
    affected_area_percent = max(
        0.0,
        min(affected_area_percent, 100.0)
    )

    # Check ML prediction
    prediction_text = str(prediction).lower()

    healthy_words = [
        "healthy",
        "normal",
        "no disease",
        "no disease detected"
    ]

    is_healthy = any(
        word in prediction_text
        for word in healthy_words
    )

    # If ML model says healthy
    if is_healthy:
        level = "Mild"
        affected_area_percent = 0.0

    # Otherwise classify based on affected area
    elif affected_area_percent < 10:
        level = "Mild"

    elif affected_area_percent <= 30:
        level = "Moderate"

    else:
        level = "Severe"

    # Return final result
    return {
        "level": level,
        "affected_area_percent": round(
            affected_area_percent,
            2
        )
    }