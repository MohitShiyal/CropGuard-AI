"""
CropGuard AI - Multi-Crop Environmental Disease Profiles
Covers Tomato, Potato, and Rice pathogens with temperature, humidity, and rainfall favorability parameters.
"""

DISEASE_PROFILES = {
    # Tomato
    "Early Blight": {
        "temperature": {"min": 10, "optimal_min": 24, "optimal_max": 29, "max": 35},
        "humidity": {"direction": "higher_is_better", "min": 60, "optimal_min": 80, "optimal_max": 95, "max": 100},
        "rainfall": {"direction": "higher_is_better", "min": 0, "optimal_min": 10, "optimal_max": 30, "max": 60},
        "weights": {"temperature": 0.35, "humidity": 0.45, "rainfall": 0.20}
    },
    "Late Blight": {
        "temperature": {"min": 10, "optimal_min": 15, "optimal_max": 22, "max": 28},
        "humidity": {"direction": "higher_is_better", "min": 75, "optimal_min": 90, "optimal_max": 100, "max": 100},
        "rainfall": {"direction": "higher_is_better", "min": 5, "optimal_min": 20, "optimal_max": 50, "max": 100},
        "weights": {"temperature": 0.30, "humidity": 0.50, "rainfall": 0.20}
    },
    "Bacterial Spot": {
        "temperature": {"min": 15, "optimal_min": 25, "optimal_max": 30, "max": 38},
        "humidity": {"direction": "higher_is_better", "min": 70, "optimal_min": 85, "optimal_max": 95, "max": 100},
        "rainfall": {"direction": "higher_is_better", "min": 10, "optimal_min": 25, "optimal_max": 60, "max": 120},
        "weights": {"temperature": 0.30, "humidity": 0.40, "rainfall": 0.30}
    },
    "Leaf Mold": {
        "temperature": {"min": 10, "optimal_min": 21, "optimal_max": 24, "max": 32},
        "humidity": {"direction": "higher_is_better", "min": 75, "optimal_min": 85, "optimal_max": 98, "max": 100},
        "rainfall": {"direction": "higher_is_better", "min": 0, "optimal_min": 5, "optimal_max": 25, "max": 50},
        "weights": {"temperature": 0.30, "humidity": 0.55, "rainfall": 0.15}
    },
    "Septoria Leaf Spot": {
        "temperature": {"min": 15, "optimal_min": 20, "optimal_max": 26, "max": 32},
        "humidity": {"direction": "higher_is_better", "min": 65, "optimal_min": 80, "optimal_max": 95, "max": 100},
        "rainfall": {"direction": "higher_is_better", "min": 5, "optimal_min": 15, "optimal_max": 40, "max": 80},
        "weights": {"temperature": 0.35, "humidity": 0.45, "rainfall": 0.20}
    },
    "Mosaic Virus": {
        "temperature": {"min": 18, "optimal_min": 26, "optimal_max": 32, "max": 40},
        "humidity": {"direction": "higher_is_better", "min": 40, "optimal_min": 60, "optimal_max": 80, "max": 95},
        "rainfall": {"direction": "lower_is_better", "min": 0, "optimal_min": 0, "optimal_max": 10, "max": 40},
        "weights": {"temperature": 0.45, "humidity": 0.35, "rainfall": 0.20}
    },
    "Yellow Leaf Curl Virus": {
        "temperature": {"min": 20, "optimal_min": 28, "optimal_max": 36, "max": 45},
        "humidity": {"direction": "lower_is_better", "min": 20, "optimal_min": 35, "optimal_max": 65, "max": 85},
        "rainfall": {"direction": "lower_is_better", "min": 0, "optimal_min": 0, "optimal_max": 5, "max": 30},
        "weights": {"temperature": 0.50, "humidity": 0.35, "rainfall": 0.15}
    },
    "Two-Spotted Spider Mite": {
        "temperature": {"min": 20, "optimal_min": 30, "optimal_max": 38, "max": 45},
        "humidity": {"direction": "lower_is_better", "min": 15, "optimal_min": 25, "optimal_max": 55, "max": 75},
        "rainfall": {"direction": "lower_is_better", "min": 0, "optimal_min": 0, "optimal_max": 2, "max": 20},
        "weights": {"temperature": 0.45, "humidity": 0.40, "rainfall": 0.15}
    },
    "Target Spot": {
        "temperature": {"min": 15, "optimal_min": 24, "optimal_max": 30, "max": 36},
        "humidity": {"direction": "higher_is_better", "min": 65, "optimal_min": 80, "optimal_max": 95, "max": 100},
        "rainfall": {"direction": "higher_is_better", "min": 5, "optimal_min": 15, "optimal_max": 35, "max": 70},
        "weights": {"temperature": 0.35, "humidity": 0.45, "rainfall": 0.20}
    },

    # Rice
    "Leaf Blast": {
        "temperature": {"min": 18, "optimal_min": 24, "optimal_max": 28, "max": 34},
        "humidity": {"direction": "higher_is_better", "min": 75, "optimal_min": 90, "optimal_max": 99, "max": 100},
        "rainfall": {"direction": "higher_is_better", "min": 10, "optimal_min": 30, "optimal_max": 80, "max": 150},
        "weights": {"temperature": 0.30, "humidity": 0.50, "rainfall": 0.20}
    },
    "Brown Spot": {
        "temperature": {"min": 16, "optimal_min": 25, "optimal_max": 30, "max": 36},
        "humidity": {"direction": "higher_is_better", "min": 65, "optimal_min": 85, "optimal_max": 95, "max": 100},
        "rainfall": {"direction": "higher_is_better", "min": 5, "optimal_min": 20, "optimal_max": 50, "max": 100},
        "weights": {"temperature": 0.35, "humidity": 0.45, "rainfall": 0.20}
    },
    "Hispa": {
        "temperature": {"min": 20, "optimal_min": 27, "optimal_max": 33, "max": 39},
        "humidity": {"direction": "higher_is_better", "min": 60, "optimal_min": 75, "optimal_max": 90, "max": 98},
        "rainfall": {"direction": "higher_is_better", "min": 5, "optimal_min": 15, "optimal_max": 40, "max": 90},
        "weights": {"temperature": 0.40, "humidity": 0.40, "rainfall": 0.20}
    },

    # Healthy
    "Healthy": {
        "temperature": {"min": 0, "optimal_min": 20, "optimal_max": 30, "max": 50},
        "humidity": {"direction": "higher_is_better", "min": 0, "optimal_min": 40, "optimal_max": 70, "max": 100},
        "rainfall": {"direction": "higher_is_better", "min": 0, "optimal_min": 5, "optimal_max": 20, "max": 100},
        "weights": {"temperature": 0.33, "humidity": 0.33, "rainfall": 0.34}
    }
}
