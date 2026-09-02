"""
CropGuard AI - Comprehensive Agronomic Knowledge Base
Includes Chemical Action, Organic Bio-Control, and Cultural Prevention for all 17 supported classes.
"""

RECOMMENDATIONS = {
    "tomato": {
        "early_blight": {
            "low": {
                "immediate_action": "Prune lower infected leaves showing concentric dark brown spots. Avoid overhead sprinkler irrigation.",
                "organic_control": "Spray 0.5% Cold-Pressed Neem Oil or Trichoderma viride bio-fungicide (5g/L).",
                "prevention": "Apply straw mulching to prevent soil-splashing, maintain 60cm spacing, and rotate with non-solanaceous crops."
            },
            "medium": {
                "immediate_action": "Spray contact fungicide Mancozeb 75% WP (2.5g/L) or Copper Oxychloride (3g/L) on both leaf surfaces.",
                "organic_control": "Apply Bacillus subtilis bio-formulation (2ml/L) in early morning hours.",
                "prevention": "Remove and burn infected leaves from the plot, stake vines for airflow, and avoid evening watering."
            },
            "high": {
                "immediate_action": "Apply systemic curative fungicide Azoxystrobin 23% SC (1ml/L) or Difenoconazole 25% EC (0.5ml/L).",
                "organic_control": "Remove heavily diseased foliage immediately; spray Pseudomonas fluorescens (5ml/L).",
                "prevention": "Enforce a 3-year crop rotation with legumes or maize. Disinfect all farming tools with 5% bleach."
            }
        },
        "late_blight": {
            "low": {
                "immediate_action": "Isolate wet corners, remove water-soaked lesions promptly, and ensure full sun exposure.",
                "organic_control": "Apply Copper Hydroxide (2g/L) or liquid compost tea as a protective foliar barrier.",
                "prevention": "Plant certified blight-resistant seeds and improve field drainage channels."
            },
            "medium": {
                "immediate_action": "Spray Cymoxanil 8% + Mancozeb 64% WP (2.5g/L) within 24 hours of detecting lesions.",
                "organic_control": "Foliar application of Trichoderma harzianum bio-agent at root zone.",
                "prevention": "Destroy volunteer tomato/potato weed hosts near the field perimeter."
            },
            "high": {
                "immediate_action": "Spray Metalaxyl-M 4% + Mancozeb 64% WP (2.5g/L) or Dimethomorph 50% WP (1g/L) immediately.",
                "organic_control": "Uproot and bury severely collapsed plants in deep pits away from fields.",
                "prevention": "Avoid planting tomatoes downwind from potato fields during cool, humid monsoon weather."
            }
        },
        "bacterial_spot": {
            "low": {
                "immediate_action": "Avoid handling plants when leaves are wet. Remove leaves with greasy, water-soaked specks.",
                "organic_control": "Spray Copper Hydroxide (2g/L) combined with Streptomycin Sulphate (0.5g/10L).",
                "prevention": "Use hot-water treated certified seeds (50°C for 25 mins) and drip irrigation only."
            },
            "medium": {
                "immediate_action": "Apply Copper Oxychloride 50% WP (2.5g/L) + Plantomycin (1g/10L water).",
                "organic_control": "Spray fermented butter-milk (chaas) solution (50ml/L) mixed with ginger-garlic extract.",
                "prevention": "Disinfect trellising stakes, maintain field hygiene, and ensure broad plant spacing."
            },
            "high": {
                "immediate_action": "Spray Kasugamycin 3% SL (1.5ml/L) along with Copper-based bactericide.",
                "organic_control": "Eradicate severely infected plants to prevent bacterium from entering fruit stems.",
                "prevention": "Avoid overhead overhead rain splashing; maintain 2-year rotation with non-host crops."
            }
        },
        "leaf_mold": {
            "low": {
                "immediate_action": "Improve greenhouse/polyhouse ventilation and reduce humidity below 80%.",
                "organic_control": "Foliar spray with sulfur-based organic powder (2g/L).",
                "prevention": "Prune lower suckers to maximize airflow around the bottom foliage."
            },
            "medium": {
                "immediate_action": "Spray Chlorothalonil 75% WP (2g/L) targeting underside of leaves.",
                "organic_control": "Apply Trichoderma viride (5g/L) spray in shaded hours.",
                "prevention": "Keep foliage dry at night and increase row-to-row spacing."
            },
            "high": {
                "immediate_action": "Apply Boscalid + Pyraclostrobin formulation (0.5g/L).",
                "organic_control": "Strip lower 1/3 canopy leaves completely.",
                "prevention": "Switch to resistant hybrids and install active exhaust fans in polyhouses."
            }
        },
        "septoria_leaf_spot": {
            "low": {
                "immediate_action": "Pick off lower leaves with circular spots having dark borders and gray centers.",
                "organic_control": "Apply Neem oil (5ml/L) with liquid soap surfactant.",
                "prevention": "Mulch soil with black plastic or organic straw to stop spores from splashing upward."
            },
            "medium": {
                "immediate_action": "Spray Mancozeb 75% WP (2.5g/L) or Zineb 75% WP (2g/L).",
                "organic_control": "Foliar application of Copper Soap (Copper Octanoate).",
                "prevention": "Avoid working in the field during morning dew or following rain."
            },
            "high": {
                "immediate_action": "Apply Difenoconazole 25% EC (0.5ml/L) or Propiconazole (1ml/L).",
                "organic_control": "Remove and burn all infected crop residue post-harvest.",
                "prevention": "Strict 3-year crop rotation avoiding tomato, potato, eggplant, and pepper."
            }
        },
        "mosaic_virus": {
            "low": {
                "immediate_action": "Wash hands with soap before touching plants. Disinfect pruners with 10% skim milk solution.",
                "organic_control": "Spray organic insecticidal soap or neem oil to suppress aphid/thrip vectors.",
                "prevention": "Plant virus-resistant hybrid varieties and eliminate weeds around field borders."
            },
            "medium": {
                "immediate_action": "Isolate and flag mottled plants. Control sucking pests using Imidacloprid 17.8% SL (0.5ml/L).",
                "organic_control": "Install yellow sticky traps (15 traps/acre) to catch vector insects.",
                "prevention": "Prohibit smoking or handling tobacco near tomato crops (prevents TMV transmission)."
            },
            "high": {
                "immediate_action": "Uproot and burn virus-infected plants to save the rest of the field.",
                "organic_control": "Apply systemic organic bio-pesticide like Verticillium lecanii.",
                "prevention": "Deep summer plowing and strict quarantine of nursery seedlings."
            }
        },
        "yellow_leaf_curl_virus": {
            "low": {
                "immediate_action": "Install yellow sticky traps (20/acre) to monitor and capture whiteflies (Bemisia tabaci).",
                "organic_control": "Spray 1% Neem Seed Kernel Extract (NSKE) or Fish Oil Rosin Soap (20g/L).",
                "prevention": "Cover seedbeds with 40-mesh insect-proof nylon nets during nursery stage."
            },
            "medium": {
                "immediate_action": "Spray systemic insecticide Acetamiprid 20% SP (0.5g/L) or Thiamethoxam 25% WG (0.3g/L).",
                "organic_control": "Spray Beauveria bassiana entomopathogenic fungus (5g/L).",
                "prevention": "Grow barrier crops like maize or sorghum in 3-4 rows around the tomato plot."
            },
            "high": {
                "immediate_action": "Spray Spiromesifen 22.9% SC (1ml/L) or Diafenthiuron 50% WP (1g/L) to knock down whitefly population.",
                "organic_control": "Remove stunted, curled plants to prevent reservoir virus spread.",
                "prevention": "Adopt TYLCV-tolerant hybrid cultivars."
            }
        },
        "two_spotted_spider_mite": {
            "low": {
                "immediate_action": "Spray water with high pressure on leaf undersides to knock off spider mites and webs.",
                "organic_control": "Spray wettable sulfur 80% WP (2.5g/L) or Horticultural mineral oil (2%).",
                "prevention": "Maintain adequate soil moisture; mites thrive in hot, dry, dusty conditions."
            },
            "medium": {
                "immediate_action": "Spray Abamectin 1.9% EC (0.5ml/L) or Fenazaquin 10% EC (1.5ml/L).",
                "organic_control": "Release predatory mites (Phytoseiulus persimilis) in greenhouses.",
                "prevention": "Keep field bunds free of weeds and avoid excessive nitrogen fertilizers."
            },
            "high": {
                "immediate_action": "Spray Propargite 57% EC (2ml/L) or Spiromesifen 22.9% SC (1ml/L).",
                "organic_control": "Apply Pongamia pinnata (Karanja) oil formulation (5ml/L).",
                "prevention": "Overhead sprinkler washing during peak hot dry weeks."
            }
        },
        "target_spot": {
            "low": {
                "immediate_action": "Prune foliage with brown lesions showing yellow halos to enhance sunlight penetration.",
                "organic_control": "Apply copper octanoate or sulfur dust.",
                "prevention": "Wider row spacing and drip irrigation."
            },
            "medium": {
                "immediate_action": "Spray Chlorothalonil 75% WP (2g/L) or Mancozeb (2.5g/L).",
                "organic_control": "Spray Trichoderma viride bio-fungicide (5g/L).",
                "prevention": "Avoid excessive nitrogen application which creates dense, humid canopies."
            },
            "high": {
                "immediate_action": "Apply Pyraclostrobin + Fluxapyroxad (0.6ml/L).",
                "organic_control": "Prune severely affected stems and burn outside field.",
                "prevention": "Rotate crops and sanitize tomato stakes."
            }
        },
        "healthy": {
            "low": {
                "immediate_action": "Crop is healthy and thriving. Continue balanced N-P-K fertilization and regular scouting.",
                "organic_control": "Apply monthly Jeevamrut or seaweed extract tonic for boosted immunity.",
                "prevention": "Maintain clean field sanitation and scheduled weekly visual inspections."
            },
            "medium": {
                "immediate_action": "No chemical intervention needed. Ensure steady irrigation cycles.",
                "organic_control": "Preventative neem oil spray (3ml/L) every 14 days.",
                "prevention": "Keep record of soil moisture and monitor weather forecasts for sudden humidity spikes."
            },
            "high": {
                "immediate_action": "Crop is in excellent health. No corrective action needed.",
                "organic_control": "Maintain organic mulch and beneficial predator insect habitats.",
                "prevention": "Continue standard crop management."
            }
        }
    },

    "potato": {
        "early_blight": {
            "low": {
                "immediate_action": "Remove affected lower leaves exhibiting target-board spots.",
                "organic_control": "Spray 0.5% Neem Oil or Trichoderma viride (5g/L).",
                "prevention": "Avoid water stress and ensure balanced potassium fertilization to strengthen leaf cuticle."
            },
            "medium": {
                "immediate_action": "Foliar spray of Mancozeb 75% WP (2.5g/L) or Propineb 70% WP (2g/L).",
                "organic_control": "Spray fermented cow urine (10%) mixed with neem leaf extract.",
                "prevention": "Proper earthing-up to protect tubers and destroy Solanum weed hosts."
            },
            "high": {
                "immediate_action": "Apply Azoxystrobin 18.2% + Difenoconazole 11.4% SC (1ml/L).",
                "organic_control": "Early haulm cutting if crop is near maturity to save tubers.",
                "prevention": "3-year crop rotation avoiding potato, tomato, and eggplant."
            }
        },
        "late_blight": {
            "low": {
                "immediate_action": "Inspect low-lying wet patches; spray protective contact fungicide immediately.",
                "organic_control": "Apply Copper Oxychloride 50% WP (2.5g/L).",
                "prevention": "Plant certified seed tubers and maintain high ridges for drainage."
            },
            "medium": {
                "immediate_action": "Apply Cymoxanil 8% + Mancozeb 64% WP (2.5g/L) or Dimethomorph (1g/L).",
                "organic_control": "Spray Trichoderma harzianum at tuber bed.",
                "prevention": "Avoid irrigation during cloudy/foggy weather when humidity exceeds 85%."
            },
            "high": {
                "immediate_action": "Spray Fenamidone 10% + Mancozeb 50% WG (2.5g/L) or Metalaxyl-M (2.5g/L). Haulm de-topping if crop is mature.",
                "organic_control": "Cut and destroy all above-ground haulms immediately to stop spore wash down to tubers.",
                "prevention": "Harvest tubers in dry weather and treat before storage with 0.5% boric acid."
            }
        },
        "healthy": {
            "low": {
                "immediate_action": "Potato plants are healthy. Maintain regular hilling/earthing up.",
                "organic_control": "Apply compost or vermicompost top-dressing.",
                "prevention": "Maintain regular weekly monitoring for aphid vectors and early blight lesions."
            },
            "medium": {
                "immediate_action": "No treatment required. Maintain balanced irrigation.",
                "organic_control": "Preventative neem spray every 15 days.",
                "prevention": "Monitor soil moisture at tuber level."
            },
            "high": {
                "immediate_action": "Crop is healthy and thriving.",
                "organic_control": "Ensure balanced nutrition.",
                "prevention": "Continue standard agronomic practices."
            }
        }
    },

    "rice": {
        "leaf_blast": {
            "low": {
                "immediate_action": "Maintain standing water (2-3 cm) in paddy field to inhibit blast spore germination.",
                "organic_control": "Spray Pseudomonas fluorescens (5g/L) or Trichoderma viride (5g/L).",
                "prevention": "Avoid excessive split applications of chemical nitrogen (urea); apply silica fertilizer."
            },
            "medium": {
                "immediate_action": "Spray Tricyclazole 75% WP (0.6g/L) or Isoprothiolane 40% EC (1.5ml/L).",
                "organic_control": "Foliar spray of 10% fermented butter-milk (chaas) with asafoetida (hing).",
                "prevention": "Seed treatment with Tricyclazole (2g/kg seed) before sowing."
            },
            "high": {
                "immediate_action": "Apply Azoxystrobin 18.2% + Difenoconazole 11.4% SC (1ml/L) or Kasugamycin 3% SL (2ml/L).",
                "organic_control": "Drain field temporarily if possible to reduce canopy humidity.",
                "prevention": "Cultivate blast-resistant paddy varieties (e.g., IR64, Pusa 1460)."
            }
        },
        "brown_spot": {
            "low": {
                "immediate_action": "Check soil for potash/silicon deficiency and correct nutrient imbalances.",
                "organic_control": "Foliar spray with Panchagavya (3%) or Neem Oil (3ml/L).",
                "prevention": "Ensure soil testing; apply recommended doses of Potassium (MOP) and Zinc."
            },
            "medium": {
                "immediate_action": "Spray Propiconazole 25% EC (1ml/L) or Mancozeb 75% WP (2g/L).",
                "organic_control": "Apply Pseudomonas fluorescens bio-agent at tillering stage.",
                "prevention": "Hot water seed treatment (52-54°C for 10 minutes) before nursery raising."
            },
            "high": {
                "immediate_action": "Apply Tebuconazole 25.9% EC (1ml/L) or Hexaconazole 5% EC (2ml/L).",
                "organic_control": "Soil application of Trichoderma viride enriched FYM (farmyard manure).",
                "prevention": "Avoid soil drought stress during panicle initiation."
            }
        },
        "hispa": {
            "low": {
                "immediate_action": "Clip and destroy leaf tips containing hispa grubs/eggs during early nursery stage.",
                "organic_control": "Pass a rope or sweep net across the canopy soaked in 0.5% kerosene emulsion.",
                "prevention": "Avoid deep water stagnation in nurseries and eradicate wild graminaceous weeds."
            },
            "medium": {
                "immediate_action": "Spray Chlorpyrifos 20% EC (2.5ml/L) or Quinalphos 25% EC (2ml/L).",
                "organic_control": "Spray Beauveria bassiana entomopathogenic formulation (5g/L).",
                "prevention": "Maintain recommended plant density to avoid over-crowded canopies."
            },
            "high": {
                "immediate_action": "Spray Flubendiamide 39.35% SC (0.2ml/L) or Cartap Hydrochloride 50% SP (1.5g/L).",
                "organic_control": "Conserve biological predators like spiders and dragonflies.",
                "prevention": "Community-wide synchronised planting across the farming cluster."
            }
        },
        "healthy": {
            "low": {
                "immediate_action": "Paddy crop is in healthy condition. Maintain water level according to growth stage.",
                "organic_control": "Apply Azospirillum and Phosphobacteria bio-fertilizers.",
                "prevention": "Scout weekly for stem borer dead hearts or leaf blast lesions."
            },
            "medium": {
                "immediate_action": "No chemical treatment needed. Ensure balanced Potash application.",
                "organic_control": "Preventative neem cake application in soil.",
                "prevention": "Ensure weed-free field bunds."
            },
            "high": {
                "immediate_action": "Crop is healthy and thriving.",
                "organic_control": "Maintain standard organic practices.",
                "prevention": "Continue regular field inspections."
            }
        }
    }
}

def get_recommendation(crop, disease, severity):
    """
    Lookup farmer-friendly actionable recommendations with immediate action,
    organic bio-control, and long-term prevention.
    """
    crop_k = str(crop).lower().strip().replace(" ", "_")
    disease_k = str(disease).lower().strip().replace(" ", "_").replace("-", "_")
    sev_k = str(severity).lower().strip()

    if sev_k not in ["low", "medium", "high"]:
        sev_k = "medium"

    # Aliases
    if crop_k in ["tamatar", "tomat"]:
        crop_k = "tomato"
    elif crop_k in ["aloo", "batata"]:
        crop_k = "potato"
    elif crop_k in ["dhan", "chawal", "bhaat"]:
        crop_k = "rice"

    try:
        return RECOMMENDATIONS[crop_k][disease_k][sev_k]
    except KeyError:
        # Fallback to general guidance
        return {
            "immediate_action": "Isolate heavily affected foliage and ensure the crop canopy stays dry. Avoid overhead watering.",
            "organic_control": "Foliar spray with 0.5% Neem Seed Kernel Extract (NSKE) or Trichoderma bio-fungicide.",
            "prevention": "Maintain proper plant spacing, clean weed hosts from field bunds, and consult your local KVK extension officer."
        }
