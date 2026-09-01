# CropGuard AI - Recommendation Knowledge Base
# Member 6: Recommendations + UX/Content

RECOMMENDATIONS = {
    "tomato": {
        "late_blight": {
            "low": {
                "immediate_action": "Remove visibly affected leaves and keep the plant area dry. Avoid watering the leaves.",
                "prevention": "Improve air circulation and avoid overhead watering. Check nearby plants regularly.",
            },
            "medium": {
                "immediate_action": "Remove infected leaves and isolate heavily affected plants if possible. Avoid overhead watering.",
                "prevention": "Maintain good spacing, improve airflow, remove plant debris, and inspect nearby plants frequently.",
            },
            "high": {
                "immediate_action": "Remove severely infected plant parts and separate heavily affected plants. Contact an agricultural expert for treatment guidance.",
                "prevention": "Avoid overhead irrigation, improve field ventilation, remove infected debris, and monitor surrounding plants closely.",
            },
        },
        "early_blight": {
            "low": {
                "immediate_action": "Remove affected lower leaves and keep foliage dry.",
                "prevention": "Maintain good plant spacing, avoid overhead watering, and remove fallen infected leaves.",
            },
            "medium": {
                "immediate_action": "Remove infected leaves and plant debris. Avoid wetting the foliage during irrigation.",
                "prevention": "Improve airflow, maintain proper spacing, and regularly inspect plants for new symptoms.",
            },
            "high": {
                "immediate_action": "Remove severely affected plant parts and seek advice from an agricultural expert.",
                "prevention": "Remove infected debris, maintain good airflow, avoid overhead watering, and monitor the crop frequently.",
            },
        },
    },

    "potato": {
        "late_blight": {
            "low": {
                "immediate_action": "Remove visibly affected leaves and avoid overhead watering.",
                "prevention": "Improve field ventilation and regularly inspect nearby plants for symptoms.",
            },
            "medium": {
                "immediate_action": "Remove infected foliage and reduce leaf wetness. Monitor surrounding plants closely.",
                "prevention": "Maintain proper plant spacing, improve airflow, and remove infected plant debris.",
            },
            "high": {
                "immediate_action": "Separate severely affected plants where practical and contact an agricultural expert for treatment guidance.",
                "prevention": "Remove infected debris, avoid prolonged leaf wetness, improve airflow, and monitor the entire field.",
            },
        },
    },

    "grape": {
        "powdery_mildew": {
            "low": {
                "immediate_action": "Remove badly affected leaves or shoots and improve airflow around the vines.",
                "prevention": "Maintain proper vine spacing and pruning. Monitor new growth regularly.",
            },
            "medium": {
                "immediate_action": "Remove heavily affected plant parts and improve ventilation through appropriate pruning.",
                "prevention": "Maintain good canopy airflow and inspect new growth frequently for recurring symptoms.",
            },
            "high": {
                "immediate_action": "Seek agricultural expert guidance promptly, especially if the disease is spreading rapidly.",
                "prevention": "Maintain an open canopy, remove heavily infected debris, and monitor the vineyard frequently.",
            },
        },
    },
}


def get_recommendation(crop, disease, severity):
    """
    Return farmer-friendly recommendations based on:
    crop + disease + severity.

    Required integration contract:
    get_recommendation(crop, disease, severity)

    Returns:
    {
        "immediate_action": "string",
        "prevention": "string"
    }
    """

    crop = crop.lower().strip()
    disease = disease.lower().strip()
    severity = severity.lower().strip()

    try:
        return RECOMMENDATIONS[crop][disease][severity]
    except KeyError:
        return {
            "immediate_action": "Keep the affected plant separate where possible and monitor it closely. Contact an agricultural expert for crop-specific advice.",
            "prevention": "Maintain good field hygiene, avoid unnecessary leaf wetness, and regularly inspect nearby plants for new symptoms.",
        }