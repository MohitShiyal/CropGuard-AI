"""
Environmental disease/pest profiles for CropGuard AI.

These profiles are used to calculate an environmental risk indicator.

IMPORTANT:
The values are MVP engineering parameters based on known environmental
preferences of the diseases/pest. They are NOT scientifically validated
disease probabilities.
"""

DISEASE_PROFILES = {

    # ---------------------------------------------------------
    # 1. BACTERIAL SPOT
    # ---------------------------------------------------------
    "Bacterial Spot": {
        "temperature": {
            "min": 15,
            "optimal_min": 24,
            "optimal_max": 30,
            "max": 40,
        },
        "humidity": {
            "min": 40,
            "optimal_min": 80,
            "optimal_max": 100,
            "max": 100,
        },
        "rainfall": {
            "min": 0,
            "optimal_min": 10,
            "optimal_max": 30,
            "max": 50,
        },
        "weights": {
            "temperature": 0.30,
            "humidity": 0.35,
            "rainfall": 0.35,
        },
    },

    # ---------------------------------------------------------
    # 2. EARLY BLIGHT
    # ---------------------------------------------------------
    "Early Blight": {
        "temperature": {
            "min": 10,
            "optimal_min": 18,
            "optimal_max": 29,
            "max": 35,
        },
        "humidity": {
            "min": 45,
            "optimal_min": 75,
            "optimal_max": 100,
            "max": 100,
        },
        "rainfall": {
            "min": 0,
            "optimal_min": 10,
            "optimal_max": 30,
            "max": 50,
        },
        "weights": {
            "temperature": 0.30,
            "humidity": 0.35,
            "rainfall": 0.35,
        },
    },

    # ---------------------------------------------------------
    # 3. HEALTHY
    # ---------------------------------------------------------
    "Healthy": {
        "temperature": {
            "min": 0,
            "optimal_min": 0,
            "optimal_max": 0,
            "max": 100,
        },
        "humidity": {
            "min": 0,
            "optimal_min": 0,
            "optimal_max": 0,
            "max": 100,
        },
        "rainfall": {
            "min": 0,
            "optimal_min": 0,
            "optimal_max": 0,
            "max": 100,
        },
        "weights": {
            "temperature": 0.0,
            "humidity": 0.0,
            "rainfall": 0.0,
        },
    },

    # ---------------------------------------------------------
    # 4. LATE BLIGHT
    # ---------------------------------------------------------
    "Late Blight": {
        "temperature": {
            "min": 5,
            "optimal_min": 10,
            "optimal_max": 20,
            "max": 30,
        },
        "humidity": {
            "min": 60,
            "optimal_min": 85,
            "optimal_max": 100,
            "max": 100,
        },
        "rainfall": {
            "min": 0,
            "optimal_min": 10,
            "optimal_max": 30,
            "max": 50,
        },
        "weights": {
            "temperature": 0.25,
            "humidity": 0.35,
            "rainfall": 0.40,
        },
    },

    # ---------------------------------------------------------
    # 5. LEAF MOLD
    # ---------------------------------------------------------
    "Leaf Mold": {
        "temperature": {
            "min": 12,
            "optimal_min": 22,
            "optimal_max": 24,
            "max": 32,
        },
        "humidity": {
            "min": 60,
            "optimal_min": 85,
            "optimal_max": 100,
            "max": 100,
        },
        "rainfall": {
            "min": 0,
            "optimal_min": 5,
            "optimal_max": 20,
            "max": 40,
        },
        "weights": {
            "temperature": 0.25,
            "humidity": 0.50,
            "rainfall": 0.25,
        },
    },

    # ---------------------------------------------------------
    # 6. MOSAIC VIRUS
    # ---------------------------------------------------------
    "Mosaic Virus": {
        "temperature": {
            "min": 0,
            "optimal_min": 20,
            "optimal_max": 30,
            "max": 40,
        },
        "humidity": {
            "min": 0,
            "optimal_min": 0,
            "optimal_max": 100,
            "max": 100,
        },
        "rainfall": {
            "min": 0,
            "optimal_min": 0,
            "optimal_max": 100,
            "max": 100,
        },
        "weights": {
            "temperature": 0.10,
            "humidity": 0.05,
            "rainfall": 0.05,
        },
    },

    # ---------------------------------------------------------
    # 7. SEPTORIA LEAF SPOT
    # ---------------------------------------------------------
    "Septoria Leaf Spot": {
        "temperature": {
            "min": 10,
            "optimal_min": 20,
            "optimal_max": 25,
            "max": 32,
        },
        "humidity": {
            "min": 50,
            "optimal_min": 80,
            "optimal_max": 100,
            "max": 100,
        },
        "rainfall": {
            "min": 0,
            "optimal_min": 10,
            "optimal_max": 30,
            "max": 50,
        },
        "weights": {
            "temperature": 0.25,
            "humidity": 0.35,
            "rainfall": 0.40,
        },
    },

    # ---------------------------------------------------------
    # 8. TARGET SPOT
    # ---------------------------------------------------------
    "Target Spot": {
        "temperature": {
            "min": 10,
            "optimal_min": 20,
            "optimal_max": 28,
            "max": 35,
        },
        "humidity": {
            "min": 50,
            "optimal_min": 75,
            "optimal_max": 100,
            "max": 100,
        },
        "rainfall": {
            "min": 0,
            "optimal_min": 10,
            "optimal_max": 30,
            "max": 50,
        },
        "weights": {
            "temperature": 0.25,
            "humidity": 0.35,
            "rainfall": 0.40,
        },
    },

    # ---------------------------------------------------------
    # 9. TWO-SPOTTED SPIDER MITE
    # ---------------------------------------------------------
    "Two-Spotted Spider Mite": {
        "temperature": {
            "min": 15,
            "optimal_min": 28,
            "optimal_max": 35,
            "max": 42,
        },
        "humidity": {
            "min": 0,
            "optimal_min": 0,
            "optimal_max": 50,
            "max": 80,
            "direction": "lower_is_better",
        },
        "rainfall": {
            "min": 0,
            "optimal_min": 0,
            "optimal_max": 2,
            "max": 20,
            "direction": "lower_is_better"
        },
        "weights": {
            "temperature": 0.50,
            "humidity": 0.30,
            "rainfall": 0.20,
        },
    },

    # ---------------------------------------------------------
    # 10. YELLOW LEAF CURL VIRUS
    # ---------------------------------------------------------
    "Yellow Leaf Curl Virus": {
        "temperature": {
            "min": 10,
            "optimal_min": 25,
            "optimal_max": 35,
            "max": 42,
        },
        "humidity": {
            "min": 0,
            "optimal_min": 40,
            "optimal_max": 80,
            "max": 100,
        },
        "rainfall": {
            "min": 0,
            "optimal_min": 0,
            "optimal_max": 20,
            "max": 50,
        },
        "weights": {
            "temperature": 0.60,
            "humidity": 0.20,
            "rainfall": 0.20,
        },
    },
}