"""
CropGuard AI - Multi-Crop Environmental Risk Engine
"""
try:
    from disease_profiles import DISEASE_PROFILES
except ImportError:
    from .disease_profiles import DISEASE_PROFILES

def calculate_temperature_score(temperature, profile):
    minimum = profile["min"]
    optimal_min = profile["optimal_min"]
    optimal_max = profile["optimal_max"]
    maximum = profile["max"]

    if temperature <= minimum or temperature >= maximum:
        return 0
    if optimal_min <= temperature <= optimal_max:
        return 100
    if temperature < optimal_min:
        score = ((temperature - minimum) / (optimal_min - minimum)) * 100
        return round(score)
    score = ((maximum - temperature) / (maximum - optimal_max)) * 100
    return round(score)

def calculate_humidity_score(humidity, profile):
    direction = profile.get("direction", "higher_is_better")
    minimum = profile["min"]
    optimal_min = profile["optimal_min"]
    optimal_max = profile["optimal_max"]
    maximum = profile["max"]

    if direction == "higher_is_better":
        if humidity <= minimum:
            return 0
        if optimal_min <= humidity <= optimal_max:
            return 100
        if humidity < optimal_min:
            score = ((humidity - minimum) / (optimal_min - minimum)) * 100
            return round(score)
        if humidity >= maximum:
            return 100
    elif direction == "lower_is_better":
        if humidity <= optimal_max:
            return 100
        if humidity >= maximum:
            return 0
        score = ((maximum - humidity) / (maximum - optimal_max)) * 100
        return round(score)
    return 0

def calculate_rainfall_score(rainfall, profile):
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
            score = ((rainfall - minimum) / (optimal_min - minimum)) * 100
            return round(score)
        if rainfall < maximum:
            score = ((maximum - rainfall) / (maximum - optimal_max)) * 100
            return round(score)
        return 0
    elif direction == "lower_is_better":
        if rainfall <= optimal_max:
            return 100
        if rainfall >= maximum:
            return 0
        score = ((maximum - rainfall) / (maximum - optimal_max)) * 100
        return round(score)
    return 0

def calculate_risk(crop, disease, temperature=26.0, humidity=75.0, rainfall=10.0):
    """
    Calculate environmental risk across Tomato, Potato, and Rice crops.
    """
    # Healthy case
    if "healthy" in str(disease).lower():
        return {"level": "Low", "score": 15}

    # Normalize disease key
    disease_match = None
    for k in DISEASE_PROFILES.keys():
        if k.lower() == str(disease).lower().strip():
            disease_match = k
            break

    if not disease_match:
        # Default profile based on early/late blight
        if "late" in str(disease).lower():
            disease_match = "Late Blight"
        else:
            disease_match = "Early Blight"

    profile = DISEASE_PROFILES.get(disease_match, DISEASE_PROFILES["Early Blight"])

    t_score = calculate_temperature_score(temperature, profile["temperature"])
    h_score = calculate_humidity_score(humidity, profile["humidity"])
    r_score = calculate_rainfall_score(rainfall, profile["rainfall"])

    weights = profile["weights"]
    score = (
        t_score * weights["temperature"]
        + h_score * weights["humidity"]
        + r_score * weights["rainfall"]
    )
    score = round(max(0, min(100, score)))

    if score < 40:
        level = "Low"
    elif score < 70:
        level = "Medium"
    else:
        level = "High"

    return {"level": level, "score": score}
