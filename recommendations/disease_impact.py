"""
CropGuard AI - Disease Impact & Consequence Knowledge Base
Structured, conservative agronomic consequence data mapping for Tomato, Potato, Rice, and Healthy crops.
Strictly follows non-guarantee scientific language (e.g. "Conditions may increase risk of...", "Unmanaged lesions may reduce...").
"""

DISEASE_IMPACTS = {
    "tomato": {
        "early_blight": {
            "summary": "Foliar necrosis may reduce active photosynthetic leaf area and spread upward if unmanaged.",
            "unmanaged_impact": [
                "Dark concentric lesions may expand across lower leaves, leading to premature leaf drop.",
                "Reduced canopy cover may expose developing fruits to direct sunscald.",
                "In prolonged humid weather, fungal spores can spread to adjacent healthy branches via splash water."
            ],
            "severity_context": {
                "low": "Early stage: localized spots on bottom leaves; high probability of containment with cultural pruning and bio-agents.",
                "medium": "Moderate stage: multiple foliage clusters affected; targeted fungicide application recommended to protect upper canopy.",
                "high": "Advanced stage: extensive defoliation risk; urgent curative treatment required to preserve yield."
            }
        },
        "late_blight": {
            "summary": "Water-soaked lesions can expand rapidly in cool, humid weather, affecting stems and fruit.",
            "unmanaged_impact": [
                "Pale green to dark water-soaked patches may enlarge across entire leaflets within 48-72 hours under wet conditions.",
                "White fungal downy growth may develop on leaf undersides during morning dews.",
                "Infection may move into stems and green fruit, causing firm, dark brown rot."
            ],
            "severity_context": {
                "low": "Early detection: isolated water-soaked spots; isolate wet patches and improve aeration immediately.",
                "medium": "Active progression: prompt preventative/curative spray needed within 24-48 hours.",
                "high": "Severe outbreak: immediate systemic protection and removal of collapsed tissue to prevent total crop loss."
            }
        },
        "bacterial_spot": {
            "summary": "Bacterial lesions may cause extensive leaf spot coalescing and blister-like fruit blemishes.",
            "unmanaged_impact": [
                "Small, dark, water-soaked spots may merge, turning leaf margins brown and ragged.",
                "Severe defoliation may occur during warm, rainy periods with heavy wind-driven rain.",
                "Surface scabs on developing tomatoes can reduce commercial market quality."
            ],
            "severity_context": {
                "low": "Early onset: spot lesions confined to few leaves; copper + bio-bactericide can arrest spread.",
                "medium": "Moderate infection: avoid overhead irrigation to stop bacterial cell splash.",
                "high": "Severe infection: eradicate severely diseased vines to safeguard surrounding plot."
            }
        },
        "leaf_mold": {
            "summary": "Yellow upper leaf patches and olive-brown mold underneath can dry out foliage in high humidity.",
            "unmanaged_impact": [
                "Pale yellow spots on upper leaf surfaces may turn yellow-brown while velvet mold grows on the reverse side.",
                "In enclosed polyhouses, leaves may curl, wither, and drop prematurely.",
                "Photosynthetic efficiency drops significantly, slowing fruit sizing."
            ],
            "severity_context": {
                "low": "Mild onset: improve ventilation and lower relative humidity below 80%.",
                "medium": "Moderate spread: apply bio-fungicide and strip lower infected suckers.",
                "high": "Dense mold: aggressive canopy pruning and targeted fungicide spray required."
            }
        },
        "septoria_leaf_spot": {
            "summary": "Numerous circular spots with dark borders may lead to progressive bottom-up defoliation.",
            "unmanaged_impact": [
                "Tiny spots with gray centers and tiny black pycnidia dots multiply on older leaves.",
                "Infected leaves turn yellow, die, and fall off progressively from the ground upward.",
                "Loss of foliage weakens plant vigor and leaves fruit vulnerable to sun injury."
            ],
            "severity_context": {
                "low": "Early stage: hand-pick affected bottom leaves and apply ground mulch.",
                "medium": "Active spotting: protective contact fungicide recommended.",
                "high": "Extensive leaf loss: systemic intervention and rigorous post-harvest debris removal."
            }
        },
        "mosaic_virus": {
            "summary": "Systemic viral infection may cause leaf mottling, stunting, and distorted fruit growth.",
            "unmanaged_impact": [
                "Light and dark green mosaic patterns appear with leaf curling and distortion.",
                "Infected plants remain stunted with reduced flower formation.",
                "Aphid and whitefly vectors may transmit the virus across the entire field."
            ],
            "severity_context": {
                "low": "Initial spotting: disinfect pruning shears and control vector insect populations.",
                "medium": "Distinct mottling: rogue out infected plants and spray organic vector deterrents.",
                "high": "Field-wide vector presence: manage sucking pests aggressively."
            }
        },
        "yellow_leaf_curl_virus": {
            "summary": "Whitefly-transmitted virus may severely cup leaf margins and arrest floral fruit set.",
            "unmanaged_impact": [
                "Young leaves cup upward with prominent yellow interveinal chlorosis.",
                "Internodes become shortened, giving plants an erect, bushy, stunted appearance.",
                "Flowers may drop before fruit set, causing significant harvest reduction."
            ],
            "severity_context": {
                "low": "Early signs: install yellow sticky traps to capture whitefly vectors.",
                "medium": "Moderate curling: apply systemic vector control and remove weed hosts.",
                "high": "Severe stunting: isolate infected patches and maintain vector management."
            }
        },
        "two_spotted_spider_mite": {
            "summary": "Microscopic mite feeding causes yellow stippling and fine webbing during hot, dry spells.",
            "unmanaged_impact": [
                "Fine yellow or white speckling spreads across leaf tops, turning foliage bronze or gray.",
                "Fine silky webbing covers growing shoots, trapping dust and reducing light absorption.",
                "Under hot, dry conditions, mite populations can multiply exponentially within days."
            ],
            "severity_context": {
                "low": "Early stippling: spray neem oil or water wash under leaves in early morning.",
                "medium": "Visible webbing: apply biological predatory mites or acaricide.",
                "high": "Heavy web blanket: thorough acaricidal coverage on undersides of all canopy leaves."
            }
        },
        "target_spot": {
            "summary": "Zonate brown necrotic lesions can cause progressive leaf blight and fruit sunken spots.",
            "unmanaged_impact": [
                "Brown lesions with subtle concentric rings expand on leaves and stems.",
                "Warm, humid microclimates encourage rapid lesion expansion.",
                "Lesions on fruit develop into dark, sunken, crater-like blemishes."
            ],
            "severity_context": {
                "low": "Initial lesions: prune bottom 20cm foliage to enhance ground airflow.",
                "medium": "Multiple spots: apply protective fungicide and stop overhead sprinkling.",
                "high": "Severe defoliation: spray recommended systemic triazole fungicide."
            }
        },
        "healthy": {
            "summary": "Canopy exhibits optimal chlorophyll density and active photosynthetic health.",
            "unmanaged_impact": [
                "No active pathogen damage or tissue chlorosis detected on analyzed leaf.",
                "Maintaining balanced nutrition and sanitation will sustain high yield potential.",
                "Continue standard preventive crop scouting and weather monitoring."
            ],
            "severity_context": {
                "low": "Optimal health: continue scheduled standard irrigation and balanced nutrition.",
                "medium": "Optimal health: monitor nearby plots for seasonal pest migration.",
                "high": "Optimal health: maintain preventive hygiene and field drainage."
            }
        }
    },
    "potato": {
        "early_blight": {
            "summary": "Brown angular target-like spots may reduce leaf area and tuber sizing vigor.",
            "unmanaged_impact": [
                "Dry brown spots with concentric ridges appear first on mature lower foliage.",
                "Extensive leaf yellowing may reduce the plant's capacity to bulk underground tubers.",
                "Warm days and alternating wet/dry conditions favor fungal sporulation."
            ],
            "severity_context": {
                "low": "Early stage: maintain balanced nitrogen and avoid water stress.",
                "medium": "Moderate spread: apply preventative contact fungicide like Mancozeb.",
                "high": "Advanced stage: use systemic fungicide to preserve functional canopy until harvest."
            }
        },
        "late_blight": {
            "summary": "Devastating oomycete pathogen can collapse foliage rapidly and cause tuber rot in wet soil.",
            "unmanaged_impact": [
                "Dark water-soaked patches expand rapidly across foliage under cool, misty conditions.",
                "Stem lesions can cause the entire above-ground plant canopy to collapse.",
                "Rainwater can wash infectious spores down into soil ridges, causing tuber dry/wet rot."
            ],
            "severity_context": {
                "low": "Early alert: inspect field depressions and apply protective barrier spray immediately.",
                "medium": "Active progression: spray Metalaxyl/Cymoxanil formulation within 24 hours.",
                "high": "Severe epidemic: protect uninfected plots, burn collapsed haulms, and hill up soil ridges."
            }
        },
        "healthy": {
            "summary": "Potato foliage is vigorous with robust photosynthetic green canopy.",
            "unmanaged_impact": [
                "No foliar blight or necrotic lesions identified.",
                "Plant is well-positioned for normal tuber initiation and bulking.",
                "Maintain good ridge hilling and balanced potassium nutrition."
            ],
            "severity_context": {
                "low": "Healthy crop: maintain regular irrigation intervals and preventive monitoring.",
                "medium": "Healthy crop: scout after rainy spells for early blight spots.",
                "high": "Healthy crop: ensure proper soil drainage around ridges."
            }
        }
    },
    "rice": {
        "leaf_blast": {
            "summary": "Spindle-shaped diamond lesions can coalesce, causing severe leaf drying during tillering.",
            "unmanaged_impact": [
                "Eye-shaped spots with gray centers and brown margins enlarge along leaf veins.",
                "Severe lesions can join together, turning entire leaf blades brown and desiccated.",
                "If blast spreads to the panicle neck at heading stage, grain filling can be severely impaired."
            ],
            "severity_context": {
                "low": "Early spots: avoid excessive urea nitrogen top-dressing; maintain 2-3cm standing water.",
                "medium": "Spreading lesions: apply Tricyclazole 75% WP (0.6g/L) or Isoprothiolane.",
                "high": "Severe canopy blast: emergency fungicide spray required to protect emerging panicles."
            }
        },
        "brown_spot": {
            "summary": "Numerous oval brown spots with yellow halos can reduce grain weight on nutrient-deficient soils.",
            "unmanaged_impact": [
                "Circular to oval brown spots scatter across seedling and adult tillers.",
                "Often associated with poor soil fertility (silicon or potassium deficiency) or drought stress.",
                "Infected glumes produce discolored, chalky, or unfilled grains."
            ],
            "severity_context": {
                "low": "Early onset: apply balanced NPK fertilizer with supplementary zinc and potassium.",
                "medium": "Moderate spotting: foliar spray with Propiconazole or Mancozeb.",
                "high": "Heavy spotting: correct soil nutritional stress and apply curative fungicide."
            }
        },
        "hispa": {
            "summary": "Spiny beetle larvae mine leaf epidermal layers, leaving parallel white streaks.",
            "unmanaged_impact": [
                "Larval mining causes clear transparent blisters between leaf veins.",
                "Adult beetles scrape green chlorophyll from leaf surfaces, producing characteristic white streaks.",
                "Heavily damaged fields show a scorched, whitish appearance from a distance."
            ],
            "severity_context": {
                "low": "Early activity: sweep net to remove adult beetles; avoid high nitrogen rates.",
                "medium": "Moderate damage: spray Chlorpyrifos or Neem-based formulation.",
                "high": "Severe infestation: apply recommended systemic insecticide to protect young tillers."
            }
        },
        "healthy": {
            "summary": "Paddy tillers show lush, uniform green foliage with no active blast or brown lesions.",
            "unmanaged_impact": [
                "No fungal blast or insect mining streaks detected on leaf surface.",
                "Crop is well-positioned for healthy tillering and panicle initiation.",
                "Continue standard water regime (alternate wetting and moderate drying)."
            ],
            "severity_context": {
                "low": "Healthy crop: maintain optimal water level and scheduled micronutrient sprays.",
                "medium": "Healthy crop: monitor field bunds and maintain weed-free borders.",
                "high": "Healthy crop: ensure proper drainage channels before monsoon peaks."
            }
        }
    }
}

def get_disease_impact(crop_name: str, disease_name: str, severity_level: str = "medium") -> dict:
    """
    Returns structured impact data for a given crop and disease.
    Normalizes keys for robust matching.
    """
    c_key = crop_name.lower().strip()
    
    # Normalize disease key
    d_clean = disease_name.lower().replace(" ", "_").replace("-", "_").strip()
    
    # Strip crop name prefix if present (e.g. "tomato_early_blight" -> "early_blight")
    if d_clean.startswith(c_key + "_"):
        d_clean = d_clean[len(c_key) + 1:]
    
    # Find matching crop dictionary
    crop_data = DISEASE_IMPACTS.get(c_key, DISEASE_IMPACTS.get("tomato"))
    
    # Match disease
    impact_data = None
    for k, v in crop_data.items():
        if k in d_clean or d_clean in k:
            impact_data = v
            break
            
    if not impact_data:
        # Fallback to healthy or general
        if "healthy" in d_clean:
            impact_data = crop_data.get("healthy", DISEASE_IMPACTS["tomato"]["healthy"])
        else:
            impact_data = {
                "summary": "Pathological lesions may reduce active photosynthetic leaf surface area if unmanaged.",
                "unmanaged_impact": [
                    "Lesions may expand across nearby foliage under favorable environmental conditions.",
                    "Photosynthetic chlorophyll activity may decrease on affected leaves.",
                    "Timely cultural and organic/chemical management is recommended to prevent spread."
                ],
                "severity_context": {
                    "low": "Early stage: localized spots; cultural pruning and bio-agents recommended.",
                    "medium": "Moderate stage: targeted treatment recommended to protect healthy foliage.",
                    "high": "Advanced stage: prompt intervention recommended to preserve crop health."
                }
            }
            
    sev_key = severity_level.lower()
    if sev_key not in ["low", "medium", "high", "critical"]:
        sev_key = "medium"
    if sev_key == "critical":
        sev_key = "high"
        
    return {
        "summary": impact_data["summary"],
        "unmanaged_impact": impact_data["unmanaged_impact"],
        "severity_context": impact_data["severity_context"].get(sev_key, impact_data["severity_context"]["medium"]),
        "urgency": "High" if sev_key in ["high", "critical"] else ("Medium" if sev_key == "medium" else "Low")
    }
