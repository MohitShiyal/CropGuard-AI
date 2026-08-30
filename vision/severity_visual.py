import cv2
import numpy as np


def create_severity_visual(
    image_path,
    prediction,
    affected_area_percent,
    level,
    output_path="severity_result.jpg"
):
    # Read image
    image = cv2.imread(image_path)

    if image is None:
        raise ValueError("Image could not be loaded.")

    # Convert to HSV
    hsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)

    # Detect green leaf regions
    green = cv2.inRange(
        hsv,
        np.array([25, 40, 40]),
        np.array([95, 255, 255])
    )

    # Detect yellow affected areas
    yellow = cv2.inRange(
        hsv,
        np.array([15, 50, 50]),
        np.array([40, 255, 255])
    )

    # Detect brown/dry affected areas
    brown = cv2.inRange(
        hsv,
        np.array([5, 30, 20]),
        np.array([25, 255, 180])
    )

    # Combine leaf regions
    leaf_mask = cv2.bitwise_or(green, yellow)
    leaf_mask = cv2.bitwise_or(leaf_mask, brown)

    # Same noise removal as severity.py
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

    # Detect affected regions
    affected_mask = cv2.bitwise_or(
        yellow,
        brown
    )

    # Keep affected regions inside leaf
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

    # Create red overlay
    overlay = image.copy()

    overlay[affected_mask > 0] = [0, 0, 255]

    # Blend original and overlay
    result_image = cv2.addWeighted(
        image,
        0.7,
        overlay,
        0.3,
        0
    )

    # Add information
    cv2.putText(
        result_image,
        f"Disease: {prediction}",
        (20, 35),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.7,
        (255, 255, 255),
        2
    )

    cv2.putText(
        result_image,
        f"Affected Area: {affected_area_percent:.2f}%",
        (20, 70),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.7,
        (255, 255, 255),
        2
    )

    cv2.putText(
        result_image,
        f"Severity: {level}",
        (20, 105),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.7,
        (255, 255, 255),
        2
    )

    # Save result
    cv2.imwrite(output_path, result_image)

    print("Severity visualization created!")
    print("Output:", output_path)