"""
CropGuard AI - Environmental Risk Engine

Calculates environmental disease/pest risk using:
- crop
- disease
- temperature
- humidity
- rainfall

This is an MVP environmental risk indicator.
It is NOT a scientifically validated disease probability model.
"""

from disease_profiles import DISEASE_PROFILES

def calculate_temperature_score(temperature, profile):
    """
    Convert temperature into a 0-100 favorability score.

    The score increases toward the optimal temperature range
    and decreases outside that range.
    """

    minimum = profile["min"]
    optimal_min = profile["optimal_min"]
    optimal_max = profile["optimal_max"]
    maximum = profile["max"]

    # Completely outside the usable temperature range
    if temperature <= minimum or temperature >= maximum:
        return 0

    # Inside the optimal temperature range
    if optimal_min <= temperature <= optimal_max:
        return 100

    # Between minimum and optimal minimum
    if temperature < optimal_min:
        score = (
            (temperature - minimum)
            / (optimal_min - minimum)
        ) * 100
        return round(score)

    # Between optimal maximum and maximum
    score = (
        (maximum - temperature)
        / (maximum - optimal_max)
    ) * 100

    return round(score)

def calculate_humidity_score(humidity, profile):
    """
    Convert relative humidity into a 0-100 environmental score.

    For most diseases, higher humidity increases favorability.

    For pests such as Two-Spotted Spider Mite, lower humidity
    increases favorability.
    """

    direction = profile.get("direction", "higher_is_better")

    minimum = profile["min"]
    optimal_min = profile["optimal_min"]
    optimal_max = profile["optimal_max"]
    maximum = profile["max"]

    # Normal case:
    # Higher humidity = more favorable
    if direction == "higher_is_better":

        if humidity <= minimum:
            return 0

        if optimal_min <= humidity <= optimal_max:
            return 100

        if humidity < optimal_min:
            score = (
                (humidity - minimum)
                / (optimal_min - minimum)
            ) * 100
            return round(score)

        if humidity >= maximum:
            return 100

    # Reverse case:
    # Lower humidity = more favorable
    elif direction == "lower_is_better":

        # Entire favorable dry range
        if humidity <= optimal_max:
            return 100

        # Entire unfavorable range
        if humidity >= maximum:
            return 0

        # Between favorable and unfavorable ranges
        score = (
            (maximum - humidity)
            / (maximum - optimal_max)
        ) * 100

        return round(score)

    return 0

def calculate_rainfall_score(rainfall, profile):
    """
    Convert rainfall into a 0-100 environmental score.

    For most diseases:
        higher rainfall = more favorable

    For pests such as Two-Spotted Spider Mite:
        lower rainfall = more favorable
    """

    direction = profile.get("direction", "higher_is_better")

    minimum = profile["min"]
    optimal_min = profile["optimal_min"]
    optimal_max = profile["optimal_max"]
    maximum = profile["max"]

    if direction == "higher_is_better":
        if rainfall <= minimum:
            return 0

        if optimal_min <= rainfall <= optimal_max:
            return 100

        if rainfall < optimal_min:
            score = (
                (rainfall - minimum)
                / (optimal_min - minimum)
            ) * 100
            return round(score)

        if rainfall < maximum:
            score = (
                (maximum - rainfall)
                / (maximum - optimal_max)
            ) * 100
            return round(score)

        return 0

    elif direction == "lower_is_better":
        # Low rainfall is favorable for pests such as Spider Mites
        if rainfall <= optimal_max:
            return 100

        if rainfall >= maximum:
            return 0

        score = (
            (maximum - rainfall)
            / (maximum - optimal_max)
        ) * 100

        return round(score)

    return 0

def calculate_risk(
    crop,
    disease,
    temperature,
    humidity,
    rainfall
):
    """
    Calculate environmental risk for a detected crop disease/pest.

    Parameters:
        crop (str): Crop name, e.g. "Tomato"
        disease (str): Detected disease/pest
        temperature (float): Temperature in Celsius
        humidity (float): Relative humidity percentage
        rainfall (float): Rainfall in mm

    Returns:
        dict:
            {
                "level": "High",
                "score": 78
            }
    """

        # Validate crop
    if crop != "Tomato":
        raise ValueError("Unsupported crop. Currently supported: Tomato")

    # Validate disease
    if disease not in DISEASE_PROFILES:
        raise ValueError(f"Unsupported disease: {disease}")

    # Validate humidity
    if not 0 <= humidity <= 100:
        raise ValueError("Humidity must be between 0 and 100")

    # Validate rainfall
    if rainfall < 0:
        raise ValueError("Rainfall cannot be negative")

        # Get the environmental profile for the selected disease
    profile = DISEASE_PROFILES[disease]

    # Calculate individual environmental scores
    temperature_score = calculate_temperature_score(
        temperature,
        profile["temperature"]
    )

    humidity_score = calculate_humidity_score(
        humidity,
        profile["humidity"]
    )

    rainfall_score = calculate_rainfall_score(
        rainfall,
        profile["rainfall"]
    )

    # Get disease-specific weights
    weights = profile["weights"]

    # Calculate weighted final risk score
    score = (
        temperature_score * weights["temperature"]
        + humidity_score * weights["humidity"]
        + rainfall_score * weights["rainfall"]
    )

    # Keep score within 0-100
    score = round(max(0, min(100, score)))

    # Convert score into a risk level
    if score < 40:
        level = "Low"
    elif score < 70:
        level = "Medium"
    else:
        level = "High"

    return {
        "level": level,
        "score": score
    }
