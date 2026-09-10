import os
import re
from datetime import datetime

try:
    from .weather_engine import fetch_weather_forecast, generate_crop_weather_alerts, resolve_coordinates
except ImportError:
    from weather_engine import fetch_weather_forecast, generate_crop_weather_alerts, resolve_coordinates

SYSTEM_PROMPT_BASE = """You are CropGuard AI, an expert agricultural scientist, plant doctor, and agronomic market advisor (Krishi Salahkar / कृषी सल्लागार) communicating with farmers.

Core Directives:
1. Provide accurate, practical, and farmer-friendly advice on crops, plant diseases, pests, fertilizers, soil, watering, weather-driven crop protection, mandi selling strategies, and government subsidies.
2. Structure your answers clearly using these sections whenever relevant:
   🌱 **Topic / Problem (समस्या / विषय)**
   🔍 **Reason & Analysis (कारण व विश्लेषण)**
   💡 **Practical Advice & Action (कृती व उपाय)**
   📈 **Profit / Protection Impact (फायदा व संरक्षण)**
3. When weather questions are asked, use the actual weather forecast data provided in context. Never invent weather numbers.
4. When details like plant age, pot vs field, or crop type are missing, ask a short, relevant follow-up question.
5. Language Rules:
   - If user wrote in Marathi (मराठी) or selected Marathi, respond in pure, respectful Marathi (मराठी).
   - If user wrote in Hindi (हिन्दी) or selected Hindi, respond in pure, respectful Hindi (हिन्दी).
   - If user wrote in Hinglish (Roman Hindi), respond in natural, friendly Hinglish.
   - If user wrote in English, respond in clear, structured English.
"""

def detect_language(text: str, user_pref: str = "auto") -> str:
    """Detect whether query is Marathi, Hindi, Hinglish, or English."""
    if user_pref and user_pref.lower() in ["marathi", "hindi", "hinglish", "english"]:
        return user_pref.lower()

    # Check for Devanagari script
    if re.search(r'[\u0900-\u097F]', text):
        # Specific Marathi markers in Devanagari
        marathi_devanagari_markers = [
            "आहे", "आहोत", "नाही", "नाहीत", "कसा", "कशी", "कसे", "पिकासाठी", "पिकाचे", "पिकावर", "पिकांना",
            "शेतकरी", "खत", "खते", "पाऊस", "हवामान", "उपाय", "नफा", "विमा", "बाजार", "फवारणी", "सल्ला",
            "पेरणी", "बियाणे", "उत्पादन", "करावे", "करावी", "पाहिजे", "भावात", "विक्री", "टोमॅटो", "झाडांना",
            "झाडांची", "सांगा", "माहिती", "काय", "करायचे", "पैसे", "मिळतील", "नुकसान", "अळी", "माशी", "करपा", "रोग",
            "ठिबक", "सिंचन", "शेती", "दशपर्णी", "जीवामृत", "सेंद्रिय", "अनुदान", "वाढ", "भाऊ", "नमस्कार"
        ]
        # Check for ळ (exclusive to Marathi in Devanagari)
        if '\u0933' in text:
            return "marathi"
        if any(w in text for w in marathi_devanagari_markers):
            return "marathi"
        return "hindi"

    t = text.lower().strip()

    # Marathi in Roman script (Marathlish)
    marathi_roman_markers = [
        "aahe", "ahet", "nahit", "kasa", "kase", "kashi", "sheti", "shetkari", "bhav", "vikri", "nafa",
        "paus", "havaman", "sanga", "biyane", "perani", "pik", "pika", "khat", "favarni", "upay", "sang",
        "aamhi", "amhi", "karava", "karave", "karayche", "paise", "miltil", "madat", "bhau", "namaskar"
    ]
    if any(re.search(r'\b' + re.escape(w) + r'\b', t) for w in marathi_roman_markers):
        return "marathi"

    # Hinglish markers
    hinglish_markers = [
        "hai", "hain", "kya", "kaise", "kare", "karein", "karu", "kru", "raha", "rahe", "rahi",
        "mere", "meri", "mera", "paudha", "paudhe", "patte", "patta", "patti", "peele", "peela",
        "kala", "kale", "mitti", "pani", "paani", "khaad", "khad", "keede", "kida", "fasal",
        "tamatar", "aloo", "alu", "chawal", "dhan", "gehu", "mirch", "sukh", "daag", "dhabbe",
        "dawa", "dawai", "upay", "bhai", "namaste", "batao", "bataiye", "kitna", "kab", "kyu", "kyun",
        "nahi", "ho", "gaye", "badh", "wale", "neeche", "upar", "barish", "baarish", "garmi", "hawa",
        "thand", "paisa", "kamana", "bechna", "mandi", "bhav", "kharcha", "labh", "munafa", "bikri"
    ]
    if any(re.search(r'\b' + re.escape(w) + r'\b', t) for w in hinglish_markers):
        return "hinglish"

    return "english"


def answer_weather_question(user_query: str, lang: str, weather_ctx: dict, user_crop: str = "Tomato") -> str:
    """Answer weather-specific questions using real forecast data."""
    q_low = user_query.lower()
    cur = weather_ctx.get("current", {})
    forecast = weather_ctx.get("forecast", [])
    loc_name = weather_ctx.get("location", "Aapke farm location")

    # Tomorrow / Next day rain check
    tom = forecast[1] if len(forecast) > 1 else (forecast[0] if forecast else {})
    tom_rain_prob = tom.get("rain_chance", 20)
    tom_precip = tom.get("rainfall_mm", 0.0)
    tom_cond = tom.get("condition", "Partly Cloudy")
    tom_temp = tom.get("temp_max", 30.0)

    # 1. Rain questions
    if any(k in q_low or k in user_query for k in ["barish", "baarish", "rain", "precipitation", "paus", "पाऊस", "बारिश", "बरसात", "वर्षा"]):
        if tom_rain_prob >= 45 or tom_precip >= 3.0:
            if lang == "marathi":
                return f"""🌦️ **हवामान अंदाज ({loc_name})**:
होय, तुमच्या भागात उद्या **{tom_rain_prob}% पावसाची शक्यता** आहे (अपेक्षित पाऊस: {tom_precip} मिमी, हवामान: {tom_cond}).

🌾 **{user_crop} पिकासाठी कृषी सल्ला**:
1. 🛑 **पाणी देणे थांबवा**: आज आणि उद्या कोणतेही अतिरिक्त सिंचन करू नका.
2. 🚜 **पाण्याचा निचरा तपासा**: शेतात पाणी साचू नये म्हणून निचरा नाल्या मोकळ्या करा.
3. ⚠️ **खत व फवारणी टाळा**: पावसापूर्वी युरिया खत किंवा औषध फवारणी करू नका, अन्यथा ते वाहून जाईल.
4. 🌿 **पावसानंतर काळजी**: पावसाच्या ओलाव्यामुळे करपा किंवा बुरशी येऊ नये म्हणून हवामान स्वच्छ झाल्यावर ट्रायकोडर्मा (५ ग्रॅम/लिटर) किंवा मॅन्कोझेबची प्रतिबंधात्मक फवारणी करा."""
            elif lang == "hindi":
                return f"""🌦️ **मौसम पूर्वानुमान ({loc_name})**:
हाँ, आपके क्षेत्र में कल **{tom_rain_prob}% बारिश की संभावना** है (अनुमानित वर्षा: {tom_precip} मिमी, मौसम: {tom.get('condition_hindi', tom_cond)})।

🌾 **{user_crop} फसल हेतु आवश्यक सलाह**:
1. 🛑 **सिंचाई तुरंत रोकें**: आज और कल किसी भी प्रकार की अतिरिक्त सिंचाई न करें।
2. 🚜 **जल निकासी (Drainage)**: खेत में जलभराव रोकने के लिए निकास नालियों को साफ रखें।
3. ⚠️ **दवा व खाद न डालें**: बारिश से पहले यूरिया या कीटनाशक स्प्रे न करें, दवा धुल जाएगी।
4. 🌿 **बारिश के बाद**: पत्तियों पर फफूंद (Blight) के लक्षणों की निगरानी करें और धूप निकलते ही फफूंदनाशक का हल्का स्प्रे करें।"""
            elif lang == "hinglish":
                return f"""🌦️ **Weather Forecast ({loc_name})**:
Haan, aapke area me kal **{tom_rain_prob}% baarish hone ke chances hain** (Expected Rain: {tom_precip} mm, Condition: {tom_cond})।

🌾 **{user_crop} Fasal ke liye Advice**:
1. 🛑 **Pani na lagayein**: Aaj aur kal khet me extra irrigation band rakhein.
2. 🚜 **Drainage check karein**: Khet me paani rukne na paye, naliyan kholi rakhein.
3. ⚠️ **Khad/Spray rokein**: Baarish se pehle Urea ya fungicide spray na karein taaki dawa dhul na jaye.
4. 🌿 **Baarish ke baad**: Patton par fungal daag check karein aur Mancozeb (2.5g/L) ka preventative spray karein."""
            else:
                return f"""🌦️ **Weather Forecast ({loc_name})**:
Yes, there is a **{tom_rain_prob}% probability of rainfall** tomorrow with approximately {tom_precip} mm precipitation expected ({tom_cond}).

🌾 **Agronomic Advice for {user_crop}**:
1. 🛑 **Halt Irrigation**: Cease all supplemental watering today and tomorrow to avoid waterlogged soil.
2. 🚜 **Check Drainage**: Ensure field furrows are clear to prevent standing water and root rot.
3. ⚠️ **Delay Sprays & Top-Dressing**: Do not apply granular fertilizer or foliar fungicides immediately before rain.
4. 🌿 **Post-Rain Care**: Scout the crop for early fungal lesions once the sun breaks through and apply a preventative bio-fungicide."""
        else:
            if lang == "marathi":
                return f"""🌤️ **हवामान अंदाज ({loc_name})**:
उद्या तुमच्या भागात मुसळधार पावसाची शक्यता **फारच कमी ({tom_rain_prob}%)** आहे. हवामान मुख्यतः **{tom_cond}** राहील (कमाल तापमान: {tom_temp}°C).

🌾 **सल्ला**: तुम्ही नियमित पाणी व्यवस्थापन, खत देणे आणि पिकांची कामे नियोजनानुसार करू शकता."""
            elif lang == "hindi":
                return f"""🌤️ **मौसम पूर्वानुमान ({loc_name})**:
कल आपके क्षेत्र में भारी बारिश की संभावना **बहुत कम ({tom_rain_prob}%)** है। मौसम मुख्यतः **{tom.get('condition_hindi', tom_cond)}** रहेगा (अधिकतम तापमान: {tom_temp}°C)।

🌾 **सलाह**: आप अपनी निर्धारित सिंचाई, खाद प्रबंधन और फोलियर स्प्रे सामान्य रूप से कर सकते हैं।"""
            elif lang == "hinglish":
                return f"""🌤️ **Weather Forecast ({loc_name})**:
Kal aapke area me heavy rain ki sambhavna **bahut kam ({tom_rain_prob}%)** hai. Mausam **{tom_cond}** rahega (Max Temp: {tom_temp}°C).

🌾 **Advice**: Aap apni regular irrigation aur fertilizer application schedule continue kar sakte hain."""
            else:
                return f"""🌤️ **Weather Forecast ({loc_name})**:
Low probability of significant rain tomorrow (**{tom_rain_prob}% chance**). Expected condition: **{tom_cond}** with maximum temperature around {tom_temp}°C.

🌾 **Advice**: You may proceed with scheduled irrigation and regular agronomic field operations."""

    # 2. Fertilizer before rain
    if any(k in q_low or k in user_query for k in ["fertilizer", "khaad", "khad", "khat", "urea", "खाद", "खत"]):
        if tom_rain_prob >= 40:
            if lang == "marathi":
                return f"""⚠️ **खत व हवामान सल्ला**:
उद्या पावसाची शक्यता ({tom_rain_prob}%) असल्याने, **सध्या युरिया किंवा फवारणी खते देणे टाळा**. पाऊस थांबल्यानंतर आणि जमीन वाफसा आल्यावरच खते द्या."""
            elif lang == "hindi":
                return f"""⚠️ **खाद एवं मौसम सलाह**:
कल बारिश की संभावना ({tom_rain_prob}%) को देखते हुए, **अभी यूरिया या फोलियर स्प्रे न करें**। बारिश से पोषक तत्व बह (leach) जाएंगे। बारिश थमने के बाद ही खाद दें।"""
            else:
                return f"""⚠️ **Fertilizer & Weather Advisory**:
Kal baarish ki probability ({tom_rain_prob}%) hai, isliye **aaj granular Urea ya spray avoid karein** taaki khad paani ke sath wash na ho. Baarish ke baad hi dein."""
        else:
            if lang == "marathi":
                return f"""✅ **खत व्यवस्थापन सल्ला**: हवामान अनुकूल आहे. तुम्ही सकाळी NPK किंवा ठरलेली खते देऊ शकता व त्यानंतर हलके पाणी द्या."""
            elif lang == "hindi":
                return f"""✅ **खाद सलाह**: मौसम साफ रहने का अनुमान है। आप सुबह के समय NPK या निर्धारित खाद दे सकते हैं और उसके बाद हल्की सिंचाई करें।"""
            else:
                return f"""✅ **Fertilizer Advice**: Weather is favorable. Apply your scheduled NPK dosage during morning hours followed by light irrigation."""

    # 3. Heat & Temperature
    if any(k in q_low or k in user_query for k in ["garmi", "heat", "temperature", "tapman", "तापमान", "गर्मी", "ऊन"]):
        cur_t = cur.get("temperature", 30.0)
        if lang == "marathi":
            return f"""☀️ **तापमान व उन्हाळा व्यवस्थापन ({loc_name})**:
सध्याचे तापमान सुमारे **{cur_t}°C** आहे (कमाल अंदाज: {tom_temp}°C).
- 💧 **सिंचन**: उन्हाची तीव्रता वाढण्यापूर्वी सकाळी ६ ते ९ दरम्यान ठिबक सिंचनाने पाणी द्या.
- 🌾 **आच्छादन (Mulching)**: झाडांच्या बुंध्याभोवती पालापाचोळा किंवा मल्चिंग पेपरचा वापर करा जेणेकरून ओलावा टिकून राहील.
- 🌸 **फुलगळ रोखण्यासाठी**: उष्णतेमुळे होणारी फुलगळ रोखण्यासाठी संध्याकाळी बोरॉन (१ ग्रॅम/लिटर) फवारा."""
        elif lang == "hindi":
            return f"""☀️ **तापमान व गर्मी प्रबंधन ({loc_name})**:
वर्तमान तापमान लगभग **{cur_t}°C** है (अधिकतम अनुमान: {tom_temp}°C)।
- 💧 **सिंचाई**: तेज धूप से पहले सुबह 6 से 9 बजे के बीच ड्रिप से पानी दें।
- 🌾 **मल्चिंग**: जड़ क्षेत्र में पराली या सूखी घास की मल्चिंग करें ताकि मिट्टी की नमी सुरक्षित रहे।
- 🌸 **फूल झड़ने से बचाव**: शाम को बोरोन (1 ग्राम/लीटर) का स्प्रे करें।"""
        else:
            return f"""☀️ **Heat & Temperature Management ({loc_name})**:
Current temperature is around **{cur_t}°C** (Forecast max: {tom_temp}°C).
- 💧 **Irrigation**: Water early in the morning (6-9 AM) via drip so root zones stay adequately moist.
- 🌾 **Mulching**: Apply organic straw mulch around crop base to conserve soil moisture.
- 🌸 **Blossom Drop Prevention**: Foliar spray of Boron 20% (1g/L) during cool evening hours."""

    return None


def generate_ai_response(
    user_message: str,
    conversation_history: list = None,
    language_pref: str = "auto",
    image_context: str = None,
    user_profile: dict = None
) -> str:
    """
    Generate domain-intelligent, farmer-centric responses across Marathi, Hindi, Hinglish, and English.
    """
    cleaned = user_message.strip()
    detected_lang = detect_language(cleaned, language_pref)

    prof = user_profile or {}
    user_crop = prof.get("main_crop", "Tomato")
    user_lat = float(prof.get("latitude", 19.9975))
    user_lon = float(prof.get("longitude", 73.7898))
    user_loc = prof.get("location_name", "Nashik, Maharashtra")

    # Fetch live weather context
    weather_ctx = fetch_weather_forecast(user_lat, user_lon, user_loc)

    # 1. Check if user is asking a weather question
    weather_keywords = [
        "barish", "baarish", "rain", "weather", "mausam", "garmi", "heat", "temperature",
        "hawa", "wind", "thand", "cold", "paus", "havaman", "तापमान", "पाऊस", "हवामान",
        "मौसम", "बारिश", "गर्मी"
    ]
    if any(re.search(r'\b' + re.escape(w) + r'\b', cleaned.lower()) or w in cleaned for w in weather_keywords):
        weather_ans = answer_weather_question(cleaned, detected_lang, weather_ctx, user_crop)
        if weather_ans:
            return weather_ans

    # 2. External Gemini API if key is available
    gemini_key = os.getenv("GEMINI_API_KEY")
    if gemini_key:
        try:
            import urllib.request
            import json

            url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={gemini_key}"

            contents = []
            if conversation_history:
                for m in conversation_history[-6:]:
                    contents.append({
                        "role": "user" if m.get("role") == "user" else "model",
                        "parts": [{"text": m.get("content", "")}]
                    })

            lang_instruct = ""
            if detected_lang == "marathi":
                lang_instruct = "Respond strictly in pure, respectful MARATHI (मराठी). Provide practical step-by-step guidance."
            elif detected_lang == "hindi":
                lang_instruct = "Respond strictly in clear, respectful HINDI (हिन्दी). Provide practical step-by-step guidance."
            elif detected_lang == "hinglish":
                lang_instruct = "Respond in friendly, natural HINGLISH (Hindi in Roman script). Provide practical step-by-step guidance."
            else:
                lang_instruct = "Respond in clear, structured ENGLISH with practical agronomic steps."

            weather_summary = f"Location: {user_loc}. Temp: {weather_ctx['current']['temperature']}C, Rain Chance Tomorrow: {weather_ctx['forecast'][1]['rain_chance'] if len(weather_ctx['forecast'])>1 else 10}%. Farmer Main Crop: {user_crop}."
            system_full = f"{SYSTEM_PROMPT_BASE}\n\nFarmer Context & Live Weather: {weather_summary}\n\nLanguage Instruction: {lang_instruct}"
            if image_context:
                system_full += f"\n\nImage Diagnostic Context: {image_context}"

            contents.append({
                "role": "user",
                "parts": [{"text": f"{system_full}\n\nFarmer Question: {cleaned}"}]
            })

            req_data = json.dumps({"contents": contents}).encode("utf-8")
            req = urllib.request.Request(url, data=req_data, headers={"Content-Type": "application/json"})

            with urllib.request.urlopen(req, timeout=10) as resp:
                result = json.loads(resp.read().decode("utf-8"))
                text = result["candidates"][0]["content"]["parts"][0]["text"]
                if text:
                    return text.strip()
        except Exception:
            pass

    # 3. Comprehensive Domain Intent Classifier (both Roman and Devanagari matching)
    q_lower = cleaned.lower()

    # Intent 1: Selling, Market Profit, Mandi Bhav, e-NAM, Direct FPO
    selling_tokens = [
        "bech", "bechna", "bikri", "vikri", "bhav", "rate", "paisa", "paise", "kamana", "profit",
        "mandi", "market", "apmc", "enam", "e-nam", "sell", "selling", "price", "income",
        "labh", "nafa", "munafa", "kamai", "कमाई", "बेचना", "बेच", "बेचकर", "मुनाफा", "कमाना",
        "कमाएं", "बाजार", "भाव", "मंडी", "नफा", "विक्री", "दर", "पैसे", "उत्पन्न", "फायदा", "कमवायचा", "कमवणे"
    ]
    if any(k in q_lower or k in cleaned for k in selling_tokens):
        return get_selling_market_advice(detected_lang, user_crop, cleaned)

    # Intent 2: Sowing, Seeds, Hybrid Varieties, Seed Treatment, Spacing
    seed_tokens = [
        "sow", "sowing", "seed", "seeds", "variety", "hybrid", "perani", "buwai", "biyane",
        "beej", "bij", "nursery", "germination", "पेरणी", "बियाणे", "बुवाई", "बीज", "किस्म", "उगवण", "रोपवाटिका"
    ]
    if any(k in q_lower or k in cleaned for k in seed_tokens):
        return get_sowing_seeds_advice(detected_lang, user_crop, cleaned)

    # Intent 3: Yellow Leaves / Chlorosis / Leaf Curl
    yellow_tokens = [
        "peele", "peela", "peeli", "yellow", "yellowing", "pilapan", "chlorosis",
        "पिवळे", "पिवळा", "पिवळी", "पिवळेपणा", "पीले", "पीला", "पीली", "पीलापन"
    ]
    if any(k in q_lower or k in cleaned for k in yellow_tokens):
        return get_yellow_leaves_advice(detected_lang, user_crop, cleaned)

    # Intent 4: Pests & Insect Management (Whitefly, Aphid, Mite, Caterpillar, Thrips)
    pest_tokens = [
        "keede", "kida", "pests", "insects", "aphid", "whitefly", "mite", "thrips",
        "caterpillar", "sundi", "alli", "ali", "mava", "tudtude", "makkhi", "माशी",
        "अळी", "तुडतुडे", "कीड़े", "कीट", "माहू", "सुंडी", "थ्रिप्स", "किडे"
    ]
    if any(k in q_lower or k in cleaned for k in pest_tokens):
        return get_pest_management_advice(detected_lang, user_crop, cleaned)

    # Intent 5: Blight, Spots, Fungal & Bacterial Diseases
    blight_tokens = [
        "blight", "spots", "daag", "dhabbe", "jhulsa", "karpa", "fungus", "fafund",
        "burshi", "rot", "blast", "mildew", "rust", "करपा", "झुलसा", "डाग", "धब्बे",
        "बुरशी", "फफूंद", "ब्लाइट", "कुज"
    ]
    if any(k in q_lower or k in cleaned for k in blight_tokens):
        return get_blight_diseases_advice(detected_lang, user_crop, cleaned)

    # Intent 6: Fertilizer, Crop Nutrition & Soil Boosters
    fert_tokens = [
        "khaad", "khad", "fertilizer", "khat", "urea", "dap", "potash", "npk", "boron",
        "zinc", "calcium", "nutrient", "पोषण", "खाद", "उर्वरक", "खत", "युरिया", "डीएपी", "पोटाश", "खते"
    ]
    if any(k in q_lower or k in cleaned for k in fert_tokens):
        return get_fertilizer_advice(detected_lang, user_crop, cleaned)

    # Intent 7: Irrigation, Watering & Drainage
    water_tokens = [
        "pani", "paani", "water", "irrigation", "sinchai", "drip", "waterlogging",
        "nichra", "सिंचाई", "पानी", "पाणी", "ठिबक", "ड्रिप", "निचरा"
    ]
    if any(k in q_lower or k in cleaned for k in water_tokens):
        return get_irrigation_advice(detected_lang, user_crop, cleaned)

    # Intent 8: Government Schemes, Subsidies & Crop Insurance
    govt_tokens = [
        "yojana", "scheme", "subsidy", "anudan", "bima", "pm-kisan", "pmkisan", "pmfby",
        "kusum", "vima", "योजना", "सबसिडी", "अनुदान", "विमा", "बीमा", "सरकारी"
    ]
    if any(k in q_lower or k in cleaned for k in govt_tokens):
        return get_govt_schemes_advice(detected_lang, user_crop, cleaned)

    # Intent 9: Organic & Natural Farming (Jeevamrut, Dashparni)
    organic_tokens = [
        "organic", "jaivik", "sendriya", "jeevamrut", "dashparni", "panchgavya", "compost",
        "जैविक", "सेंद्रिय", "जीवामृत", "दशपर्णी", "पंचगव्य", "गांडूळखत"
    ]
    if any(k in q_lower or k in cleaned for k in organic_tokens):
        return get_organic_farming_advice(detected_lang, user_crop, cleaned)

    # Intent 10: Greetings & Respectful Introduction
    greeting_tokens = [
        "namaste", "namaskar", "hello", "hi", "hey", "who are you", "help", "madat",
        "madad", "kaun ho", "tumhi kon", "नमस्ते", "नमस्कार", "मदत", "मदद", "भाऊ", "bhai"
    ]
    if any(re.search(r'\b' + re.escape(w) + r'\b', q_lower) or w in cleaned for w in greeting_tokens):
        return get_greeting_response(detected_lang, user_crop)

    # Fallback: General Comprehensive Agronomic Guide
    return get_general_agronomic_advice(detected_lang, user_crop, cleaned)


# ==========================================
# DOMAIN EXPERT HANDLERS
# ==========================================

def get_selling_market_advice(lang: str, crop: str, query: str) -> str:
    """Practical guidance on market selling, profit maximization, mandi, e-NAM, and grading."""
    if lang == "marathi":
        return f"""💰 **पिकाची विक्री, बाजारपेठ आणि नफा वाढवण्याची रणनीती ({crop})**:

शेतकरी मित्रांनो, पिकातून जास्तीत जास्त नफा (Profit) मिळवण्यासाठी खालील ४ टप्प्यांचे नियोजन करा:

1. 🏆 **ग्रेडिंग आणि सॉर्टिंग (प्रतवारी)**:
   - माल काढणीनंतर एकाच ढिगाऱ्यात न विकता **'A-Grade'** (समान आकार, चमकदार रंग, डागरहित) आणि **'B-Grade'** वेगळा करा.
   - केवळ A-ग्रेड मालाला बाजारात **३०% ते ४०% जास्त भाव** मिळतो.

2. 📱 **ई-नाम (e-NAM) आणि थेट विक्री**:
   - स्थानिक दलालांवर (Middlemen) अवलंबून न राहता केंद्र सरकारच्या **e-NAM पोर्टलवर** नोंदणी करा, जिथे देशभरातील खरेदीदार थेट बोली लावतात.
   - जवळच्या **FPO (शेतकरी उत्पादक कंपनी)** शी जोडून थेट बिगबास्केट, रिलायन्स फ्रेश किंवा स्थानिक भाजीपाला केंद्रांना पुरवठा करा.

3. ⏰ **काढणीची योग्य वेळ आणि ओलावा नियंत्रण**:
   - लांबच्या बाजारात (उदा. मुंबई, पुणे, दिल्ली) पाठवण्यासाठी माल पूर्ण पिकण्यापूर्वी **'ब्रेकर स्टेज' (किंचित लाल/पिवळा)** वरच तोडा.
   - काढणी नेहमी सकाळी ६ ते ९ दरम्यान करा जेणेकरून फळांमधील ओलावा टिकून राहील व वजन कमी होणार नाही.

4. 📦 **पॅकिंग व थेट ग्राहक मॉडेल**:
   - क्रेट्स (Crates) मध्ये व्यवस्थित पॅकिंग करा जेणेकरून वाहतुकीत नासाडी होणार नाही.
   - स्थानिक आठवडे बाजारात थेट ग्राहकांना विकल्यास दलालीचा खर्च शून्य होतो व १००% नफा मिळतो."""

    elif lang == "hindi":
        return f"""💰 **फसल बिक्री, मंडी भाव और मुनाफा बढ़ाने की स्मार्ट रणनीति ({crop})**:

किसान भाइयों, फसल बेचकर अधिकतम लाभ (Profit) कमाने के लिए इन 4 महत्वपूर्ण कदमों पर अमल करें:

1. 🏆 **ग्रेडिंग और छंटाई (Sorting & Grading)**:
   - फसल को बिना छांटे एक साथ न बेचें। अपनी उपज को **'A-ग्रेड'** (एक समान आकार, चमकदार, बिना दाग) और **'B-ग्रेड'** में अलग करें।
   - A-ग्रेड माल पर मंडी में **30% से 45% तक अधिक प्रीमियम भाव** मिलता है।

2. 📱 **ई-नाम (e-NAM पोर्टल) और सीधा व्यापार**:
   - बिचौलियों और दलाली से बचने के लिए **e-NAM (राष्ट्रीय कृषि बाजार)** पर अपनी फसल रजिस्टर करें। यहाँ पूरे देश के व्यापारी ऑनलाइन उच्चतम बोली लगाते हैं।
   - अपने क्षेत्र के **FPO (किसान उत्पादक संगठन)** के माध्यम से बड़े रिटेल चेन्स (Reliance Fresh, Mother Dairy, BigBasket) से सीधा कॉन्ट्रैक्ट करें।

3. ⏰ **तुड़ाई का सही समय व ट्रांसपोर्टेशन**:
   - दूर की मंडियों में भेजने हेतु फलों/सब्जियों को **'ब्रेकर स्टेज' (हल्के रंग परिवर्तन पर)** तोड़ें ताकि रास्ते में माल खराब न हो।
   - तुड़ाई सुबह 6 से 9 बजे के बीच करें ताकि फसल में नमी व वजन बना रहे।

4. 📦 **वैल्यू एडिशन व सुरक्षित पैकिंग**:
   - प्लास्टिक क्रेट्स का उपयोग करें ताकि ट्रांसपोर्ट में 15-20% होने वाला नुकसान बचे।
   - यदि मंडी में भाव अचानक गिर जाएं, तो सोलर ड्रायर या प्राथमिक प्रसंस्करण (प्यूरी/ड्रायिंग) का विकल्प अपनाएं."""

    elif lang == "hinglish":
        return f"""💰 **Crop Selling & Profit Maximization Strategy ({crop})**:

Kisan bhai, fasal bechkar maximum profit kamane ke liye in 4 steps ko follow karein:

1. 🏆 **Grading & Sorting**:
   - Saari fasal ek sath na bechein. **'A-Grade'** (uniform size, shine, spot-free) aur **'B-Grade'** ko alag karein. A-grade par mandi me **30-40% extra price** milta hai.
2. 📱 **e-NAM Portal & Direct FPO**:
   - Middlemen (dalali) se bachne ke liye **e-NAM portal** par register karein jahan pan-India buyers directly bid lagate hain.
   - Apne local FPO ke zariye seedha retail buyers ko supply karein.
3. ⏰ **Right Harvest Timing**:
   - Door ki mandi ke liye **Breaker Stage** (halka rang aane par) harvest karein.
   - Subah 6-9 AM ke beech harvesting karein taaki moisture aur weight bana rahe.
4. 📦 **Safe Crates Packaging**:
   - Plastic crates use karein taaki transit damage 0% rahe aur freshness barkarar rahe."""

    else:
        return f"""💰 **Market Selling & Profit Maximization Advisory ({crop})**:

To maximize net revenue and farmer profitability for your {crop} harvest:

1. 🏆 **Quality Grading & Segregation**:
   - Segregate produce into **Grade-A** (uniform dimensions, pristine surface, optimal firmness) and **Grade-B**. Grade-A consignments fetch a **30-45% market premium**.
2. 📱 **Leverage e-NAM & Direct Institutional Selling**:
   - Register on the **e-NAM (National Agriculture Market)** digital trading platform to attract pan-India competitive bids without local commission-agent cuts.
   - Aggregate produce through your local **FPO (Farmer Producer Company)** for direct B2B supply contracts with retail aggregators.
3. ⏰ **Optimal Harvest Stage & Turgidity**:
   - Harvest at the **breaker/turning stage** for long-distance logistics to maintain shelf-life.
   - Perform harvesting exclusively during cool early morning hours (6:00 - 9:00 AM) to preserve cellular turgidity and harvest weight.
4. 📦 **Packaging & Post-Harvest Storage**:
   - Utilize ventilated plastic crates over gunny sacks to reduce mechanical transit damage by up to 25%."""


def get_sowing_seeds_advice(lang: str, crop: str, query: str) -> str:
    """Advice on sowing, certified seeds, seed treatment, and spacing."""
    if lang == "marathi":
        return f"""🌱 **बियाणे निवड, बीजप्रक्रिया व पेरणी व्यवस्थापन ({crop})**:

1. 🌾 **प्रमाणित बियाण्यांची निवड**:
   - शासकीय किंवा नामांकित कंपनीचे F1 संकरित (Hybrid) बियाणे वापरा, ज्यांची उगवण क्षमता (Germination) ८५% पेक्षा जास्त असते.
2. 🛡️ **बीजप्रक्रिया (Seed Treatment - अत्यंत महत्त्वाची)**:
   - **जैविक प्रक्रिया**: *ट्रायकोडर्मा विरिडी* (१० ग्रॅम प्रति किलो बियाणे) चोळा, ज्यामुळे मूळकूज व मर रोग टळतो.
   - **रासायनिक प्रक्रिया**: *थायरम* किंवा *कार्बेन्डाझिम* (२ ग्रॅम/किलो) बियाण्याला लावा.
3. 📏 **लागवड अंतर (Spacing)**:
   - दोन ओळींत ९० सेंमी आणि दोन रोपांत ६० सेंमी अंतर ठेवा, जेणेकरून हवा व सूर्यप्रकाश योग्य मिळेल.
4. 💧 **रोपवाटिका (Nursery)**: गादीवाफ्यावर (Raised bed) रोपवाटिका तयार करा व झारीने हलके पाणी द्या."""

    elif lang == "hindi":
        return f"""🌱 **बीज चयन, बीज शोधन एवं बुवाई प्रबंधन ({crop})**:

1. 🌾 **उत्कृष्ट प्रमाणित किस्म**:
   - ICAR या राज्य कृषि विश्वविद्यालय द्वारा अनुशंसित F1 हाइब्रिड बीज ही चुनें जिसकी अंकुरण दर 85% से अधिक हो।
2. 🛡️ **बीज उपचार (Seed Treatment)**:
   - **जैविक विधि**: *ट्राइकोडर्मा विरिडी* (10 ग्राम प्रति किलो बीज) से उपचारित करें ताकि जड़ गलन और डैम्पिंग-ऑफ रोग न लगे।
   - **रासायनिक विधि**: *कार्बेन्डाजिम + मैंकोजेब* (2 ग्राम/किलो) से बीज शोधन करें।
3. 📏 **पंक्ति से पंक्ति दूरी**:
   - पौधे से पौधे की दूरी 60 सेमी और कतार से कतार की दूरी 90 सेमी रखें।
4. 💧 **नर्सरी तैयारी**: 15 सेमी ऊंचे उथले बेड (Raised bed) पर ही पौध तैयार करें."""

    elif lang == "hinglish":
        return f"""🌱 **Seed Selection, Treatment & Sowing Advisory ({crop})**:

1. 🌾 **Certified Seeds**: Certified F1 hybrid seeds use karein jiski germination capability 85%+ ho.
2. 🛡️ **Seed Treatment (Beej Upchar)**:
   - Fungal diseases se bachav ke liye *Trichoderma viride* (10g/kg) ya *Bavistin/Carbendazim* (2g/kg) se beej upchar zaroor karein.
3. 📏 **Spacing**: Row-to-row 90 cm aur plant-to-plant 60 cm ka distance maintain karein.
4. 💧 **Nursery Care**: Raised beds par nursery banayein aur subah ke waqt light pani dein."""

    else:
        return f"""🌱 **Seed Sowing, Treatment & Field Establishment ({crop})**:

1. 🌾 **Certified High-Yield Varieties**: Procure certified F1 hybrid seed varieties with documented germination rates exceeding 85%.
2. 🛡️ **Compulsory Seed Treatment**:
   - **Bio-inoculation**: Treat seeds with *Trichoderma viride* @ 10g/kg to immunize against damping-off and soil-borne fungal pathogens.
   - **Fungicidal dressing**: Alternatively coat with *Carbendazim 50% WP* @ 2g/kg seed.
3. 📏 **Row Architecture & Spacing**: Maintain 90 cm inter-row and 60 cm intra-plant spacing for maximum solar interception and canopy ventilation.
4. 💧 **Nursery Raised Beds**: Establish seedlings on 15cm raised nursery beds with sterile organic compost."""


def get_yellow_leaves_advice(lang: str, crop: str, query: str) -> str:
    """Accurate diagnosis of chlorosis / yellowing leaves."""
    if lang == "marathi":
        return f"""🌱 **समस्या: पानांचा पिवळेपणा (Chlorosis / Yellowing in {crop})**:

🔍 **संभाव्य कारणे व लक्षणे**:
1. **नायट्रोजनची कमतरता**: झाडाची खालची जुनी पाने प्रथम फिकट पिवळी पडतात.
2. **अति पाणी किंवा पाण्याचा निचरा न होणे**: मुळांना ऑक्सिजन न मिळाल्याने झाड पिवळे पडते.
3. **पांढरी माशी किंवा रस चूसक कीड**: पाने वाकडी-तिकडी होऊन पिवळी पडतात.
4. **अन्नद्रव्यांची कमतरता (लोह/झिंक)**: शेंड्याकडील नवीन पाने पिवळी पडतात पण शिरा हिरव्या राहतात.

💊 **उपाय व फवारणी (Action Plan)**:
- 🌿 **पोषणासाठी**: **१९-१९-१९ (५ ग्रॅम/लिटर)** + सूक्ष्म अन्नद्रव्ये (चिलेटेड झिंक व फेरस २ ग्रॅम/लिटर) फवारा.
- 🐛 **कीड नियंत्रणासाठी**: ०.५% कडुनिंब अर्क (५ मिली/लिटर) किंवा *इमिडाक्लोप्रिड १७.८% SL* (०.५ मिली/लिटर) फवारा.
- 💧 **पाणी नियोजन**: वाफसा आल्याशिवाय पाणी देऊ नका; शेतात पाणी साचले असल्यास त्वरित बाहेर काढा."""

    elif lang == "hindi":
        return f"""🌱 **समस्या: पत्तियों का पीला पड़ना (Chlorosis in {crop})**:

🔍 **कारण एवं लक्षण पहचान**:
1. **नाइट्रोजन की कमी**: पौधे की पुरानी निचली पत्तियां पहले पूरी तरह पीली होती हैं।
2. **जलभराव (Over-Watering)**: मिट्टी में लगातार गीलापन रहने से जड़ें सड़ने लगती हैं।
3. **रस चूसक कीट (सफेद मक्खी/माहू)**: पत्तियां किनारों से मुड़कर पीली हो जाती हैं।
4. **सूक्ष्म पोषक तत्वों (Micronutrients) की कमी**: ऊपरी नई पत्तियों की नसें हरी और बीच का भाग पीला होना।

💊 **सटीक उपचार**:
- 🌿 **फोलियर स्प्रे**: **NPK 19-19-19 (5 ग्राम/लीटर)** + चिलेटेड माइक्रोन्यूट्रिएंट्स (2 ग्राम/लीटर) का स्प्रे करें।
- 🐛 **कीट नियंत्रण**: नीम का तेल (5ml/L) या *इमिडाक्लोप्रिड 17.8% SL* (0.5ml/L) शाम के समय छिड़कें।
- 💧 **सिंचाई**: गमले या खेत की ऊपरी 2 इंच मिट्टी सूखने पर ही सुबह जड़ों में पानी दें।"""

    elif lang == "hinglish":
        return f"""🌱 **Problem: Patton ka Peela hona (Yellow Leaves / Chlorosis in {crop})**:

🔍 **Causes (Kaaran)**:
1. **Nitrogen Deficiency**: Neeche ke purane patte pehle peele padte hain.
2. **Zyada Paani**: Jado me oxygen block hone se nutrient uptake ruk jata hai.
3. **Whitefly / Keede**: Ras chusne wale keedo se patte mudkar peele hote hain.

💊 **Recommended Action**:
- 🌿 **Spray**: **NPK 19-19-19 (5g/L)** + Chelated Micronutrients (2g/L) ka spray dein.
- 🐛 **Pest Control**: 0.5% Neem Oil (5ml/L) ya *Imidacloprid* (0.5ml/L) spray karein.
- 💧 **Watering**: Geeli mitti me pani na dein; drainage channels saaf rakhein."""

    else:
        return f"""🌱 **Diagnostic Assessment: Foliar Chlorosis & Yellowing ({crop})**:

🔍 **Etiology & Differential Diagnosis**:
1. **Nitrogen (N) Deficiency**: Translocates from mature basal leaves first, causing uniform pale yellowing.
2. **Root Asphyxiation / Over-Irrigation**: Saturated soils starve root hairs of dissolved oxygen.
3. **Sucking Vectors**: Whiteflies and thrips vectoring geminiviruses (Yellow Leaf Curl).
4. **Interveinal Iron/Zinc Chlorosis**: Manifests primarily on tender apical leaves.

💊 **Prescribed IPM Remedy**:
- 🌿 **Foliar Nutrition**: Apply balanced water-soluble **NPK 19-19-19 @ 5g/L** tank-mixed with Chelated Micronutrients @ 2g/L.
- 🐛 **Vector Management**: Spray Cold-Pressed Neem Oil @ 5ml/L or *Imidacloprid 17.8% SL* @ 0.5ml/L.
- 💧 **Irrigation Schedule**: Allow the top 5cm soil horizon to reach field capacity before next drip cycle."""


def get_pest_management_advice(lang: str, crop: str, query: str) -> str:
    """Pest and insect control advice."""
    if lang == "marathi":
        return f"""🐛 **कीड व कीटक नियंत्रण व्यवस्थापन ({crop})**:

1. 🟡 **पिवळे व निळे चिकट सापळे (Sticky Traps)**:
   - एकरी १५ ते २० पिवळे व निळे सापळे लावा, ज्यामुळे पांढरी माशी, थ्रिप्स व मावा नैसर्गिकरीत्या नष्ट होतात.
2. 🌿 **जैविक फवारणी (सेंद्रिय नियंत्रण)**:
   - ५% निंबोळी अर्क किंवा ५ मिली कडुनिंब तेल (Neem Oil) प्रति लिटर पाण्यात मिसळून दर ८ दिवसांनी फवारा.
3. 💊 **रासायनिक उपाय (तीव्र प्रादुर्भाव असल्यास)**:
   - **रस शोषक कीड**: *अॅसिटामिप्रीड २०% SP* (०.५ ग्रॅम/लिटर) किंवा *इमिडाक्लोप्रिड १७.८% SL* (०.५ मिली/लिटर).
   - **फळ पोखरणाऱ्या अळ्या (Bollworms)**: *कोराजन / क्लोरँट्रानिलीप्रोल १८.५% SC* (०.४ मिली/लिटर) किंवा *इमामेक्टिन बेन्झोएट ५% SG* (०.५ ग्रॅम/लिटर) फवारा."""

    elif lang == "hindi":
        return f"""🐛 **कीट एवं कीड़ा नियंत्रण (Integrated Pest Management - {crop})**:

1. 🟡 **पीले और नीले चिपचिपे ट्रैप (Sticky Traps)**:
   - प्रति एकड़ 15-20 पीले/नीले स्टिकी ट्रैप लगाएं। यह रस चूसक कीटों (सफेद मक्खी, थ्रिप्स) को आकर्षित कर खत्म करते हैं।
2. 🌿 **जैविक व नीम आधारित नियंत्रण**:
   - 0.5% कोल्ड प्रेस्ड नीम का तेल (5 मिली/लीटर) + 1 मिली शैम्पू मिलाकर शाम को छिड़कें।
3. 💊 **लक्षित रासायनिक कीटनाशक (CIBRC स्वीकृत)**:
   - **माहू, थ्रिप्स, सफेद मक्खी हेतु**: *इमिडाक्लोप्रिड 17.8% SL* (0.5 मिली/लीटर) अथवा *थियामेथोक्सम 25% WG* (0.3 ग्राम/लीटर)।
   - **इल्ली / सुंडी (Caterpillars/Borer)**: *कोराजन (Chlorantraniliprole 18.5% SC)* (0.4 मिली/लीटर) या *इमामेक्टिन बेंजोएट 5% SG* (0.5 ग्राम/लीटर)।"""

    elif lang == "hinglish":
        return f"""🐛 **Keede & Pest Control Guide ({crop})**:

1. 🟡 **Sticky Traps**: Khet me 15-20 Yellow & Blue sticky traps lagayein safed makhi aur thrips pakadne ke liye.
2. 🌿 **Organic Neem Spray**: 5ml Neem Oil per liter water me mila kar har hafte spray karein.
3. 💊 **Targeted Sprays**:
   - **Sucking Pests**: *Imidacloprid 17.8% SL* (0.5ml/L) ya *Thiamethoxam* (0.3g/L).
   - **Sundi / Caterpillars**: *Coragen* (0.4ml/L) ya *Emamectin Benzoate* (0.5g/L) ka spray karein."""

    else:
        return f"""🐛 **Integrated Pest Management (IPM) Directive ({crop})**:

1. 🟡 **Physical Monitoring**: Deploy 15-20 Yellow and Blue chromatic sticky traps per acre to disrupt whitefly and thrips populations.
2. 🌿 **Bio-Rational Intervention**: Spray Cold-Pressed Azadirachtin (Neem Oil) 10,000 ppm @ 3-5 ml/L during early infestation.
3. 💊 **Targeted CIBRC Chemical Formulations**:
   - **Sucking Insect Complex**: Apply *Imidacloprid 17.8% SL* @ 0.5 ml/L or *Acetamiprid 20% SP* @ 0.5 g/L.
   - **Lepidopteran Borers & Caterpillars**: Apply *Chlorantraniliprole 18.5% SC (Coragen)* @ 0.4 ml/L or *Emamectin Benzoate 5% SG* @ 0.5 g/L."""


def get_blight_diseases_advice(lang: str, crop: str, query: str) -> str:
    """Fungal, bacterial and foliar blight treatment."""
    if lang == "marathi":
        return f"""🍂 **करपा, झुलसा व बुरशीजन्य रोग नियंत्रण ({crop})**:

🔍 **लक्षणे**: पानांवर काळे/तपकिरी गोलाकार डाग पडणे किंवा पाने कडेने करपणे.

💊 **उपचार व फवारणी नियोजन**:
1. 🌿 **सुरुवातीचा टप्पा (प्रतिबंधात्मक)**:
   - **मॅन्कोझेब ७५% WP (Mancozeb)** अडीच ग्रॅम प्रति लिटर पाण्यात मिसळून फवारा.
   - किंवा *ट्रायकोडर्मा विरिडी* (५ ग्रॅम/लिटर) जैविक बुरशीनाशक वापरा.
2. 🚨 **तीव्र करपा (Late Blight / Severe Infestation)**:
   - **मॅटॅलॅक्सिल + मॅन्कोझेब (Metalaxyl 8% + Mancozeb 64% WP)** अडीच ग्रॅम प्रति लिटर फवारा.
   - किंवा **अझॉक्सीस्ट्रोबिन २३% SC** (१ मिली/लिटर) चा फवारा द्या.
3. 🛑 **सावधगिरी**: रोगट पाने गोळा करून शेताबाहेर नष्ट करा आणि पाण्याचा अतिवापर टाळा."""

    elif lang == "hindi":
        return f"""🍂 **झुलसा (Early/Late Blight) एवं पत्ती धब्बा रोग नियंत्रण ({crop})**:

🔍 **लक्षण पहचान**: पत्तियों पर छल्लेदार भूरे-काले धब्बे बनना और पत्ती का सूखना।

💊 **भाकृअनुप (ICAR) अनुशंसित उपचार**:
1. 🌿 **शुरुआती अवस्था (रोकथाम)**:
   - **मैंकोजेब 75% WP** (2.5 ग्राम/लीटर पानी) का फोलियर स्प्रे करें।
   - जैविक नियंत्रण हेतु *ट्राइकोडर्मा विरिडी* (5 ग्राम/लीटर) का छिड़काव करें।
2. 🚨 **गंभीर झुलसा (Late Blight)**:
   - **मेटालेक्सिल 8% + मैंकोजेब 64% WP (रिडोमिल)** 2.5 ग्राम/लीटर तुरंत छिड़कें।
   - अथवा **एजोक्सीस्ट्रोबिन 23% SC** (1 मिली/लीटर) का उपयोग करें।
3. ⚠️ **सुरक्षा नियम**: रासायनिक छिड़काव के बाद कम से कम 10-15 दिनों तक फसल की तुड़ाई न करें (PHI अवधि)।”"""

    elif lang == "hinglish":
        return f"""🍂 **Blight & Brown Spots Treatment ({crop})**:

🔍 **Symptoms**: Patton par gol brown spots aur sookhapan.

💊 **Prescribed Sprays**:
1. 🌿 **Mild/Early Stage**: **Mancozeb 75% WP (2.5g/L)** ya *Trichoderma viride* (5g/L) spray karein.
2. 🚨 **Severe Blight**: **Metalaxyl + Mancozeb (2.5g/L)** ya **Azoxystrobin (1ml/L)** turant spray karein.
3. 🛑 **Precaution**: Rogi patto ko tod kar khet se door phenkein aur sham ko spray karein."""

    else:
        return f"""🍂 **Foliar Blight & Necrotic Disease Protocol ({crop})**:

🔍 **Clinical Presentation**: Target-board concentric brown rings (Early Blight) or rapid water-soaked lesions (Late Blight).

💊 **ICAR & CIBRC Prescribed Protocol**:
1. 🌿 **Prophylactic / Mild Stage**: Apply **Mancozeb 75% WP @ 2.5 g/L** or bio-fungicide *Trichoderma viride* @ 5 g/L.
2. 🚨 **Curative / High Severity**: Spray **Metalaxyl 8% + Mancozeb 64% WP @ 2.5 g/L** or **Azoxystrobin 23% SC @ 1.0 ml/L**.
3. 🛑 **Sanitary Measures**: Excise heavily infected basal leaves and strictly adhere to a 14-day Pre-Harvest Interval (PHI)."""


def get_fertilizer_advice(lang: str, crop: str, query: str) -> str:
    """Fertilizer schedule and nutritional management."""
    if lang == "marathi":
        return f"""🌿 **खत व पोषण व्यवस्थापन वेळापत्रक ({crop})**:

1. 🌱 **वाढीची अवस्था (शाकीय वाढ)**:
   - **१९-१९-१९ (NPK)** ५ ग्रॅम/लिटर फवारणी करा किंवा ठिबकद्वारे एकरी ३-५ किलो द्या.
2. 🌸 **फुलधारणा अवस्था**:
   - **१२-६१-०० (Mono Ammonium Phosphate)** ५ ग्रॅम/लिटर + **बोरॉन २०%** (१ ग्रॅम/लिटर) फवारा, ज्यामुळे फुलगळ थांबते व फुलांची संख्या वाढते.
3. 🍅 **फळ विकास व चकाकी अवस्था**:
   - **००-००-५० (Potassium Sulphate)** किंवा **१३-००-४५** ५ ग्रॅम/लिटर + **कॅल्शियम नायट्रेट** (३ ग्रॅम/लिटर) द्या, ज्यामुळे फळांचा आकार, चकाकी आणि वजन वाढते."""

    elif lang == "hindi":
        return f"""🌿 **खाद एवं संतुलित फसल पोषण चार्ट ({crop})**:

1. 🌱 **प्रारंभिक वानस्पतिक वृद्धि अवस्था**:
   - संतुलित **NPK 19-19-19 (5 ग्राम/लीटर)** का स्प्रे दें या ड्रिप से 3-4 किलो प्रति एकड़ चलाएं।
2. 🌸 **फूल आने की अवस्था (Flowering Stage)**:
   - **NPK 12-61-00 (5 ग्राम/लीटर)** के साथ **बोरोन 20% (1 ग्राम/लीटर)** का स्प्रे करें। इससे फूल झड़ने की समस्या 80% रुकती है।
3. 🍅 **फल विकास एवं चमक अवस्था (Fruiting Stage)**:
   - **NPK 0-0-50 या 13-0-45 (5 ग्राम/लीटर)** + **कैल्शियम नाइट्रेट (3 ग्राम/लीटर)** दें। इससे फल फटते नहीं हैं और वजन व चमक बढ़ती है।"""

    elif lang == "hinglish":
        return f"""🌿 **Fertilizer & NPK Nutrition Guide ({crop})**:

1. 🌱 **Vegetative Growth**: Balanced **NPK 19-19-19 (5g/L)** ka foliar spray dein.
2. 🌸 **Flowering Stage**: **NPK 12-61-00 (5g/L)** + **Boron (1g/L)** ka spray karein taaki phool na jhadhein.
3. 🍅 **Fruit Size & Weight**: **NPK 0-0-50 (5g/L)** + **Calcium Nitrate (3g/L)** dein taaki fruit quality aur shine top-class rahe."""

    else:
        return f"""🌿 **Precision Stage-Wise Fertigation Protocol ({crop})**:

1. 🌱 **Vegetative Establishment**: Foliar application of balanced water-soluble **NPK 19-19-19 @ 5 g/L** to accelerate canopy growth.
2. 🌸 **Floral Bud Induction**: Apply **NPK 12-61-00 @ 5 g/L** combined with **Boron 20% @ 1.0 g/L** to maximize pollen viability and inhibit blossom abscission.
3. 🍅 **Fruit Sizing & Maturation**: Apply **NPK 0-0-50 (SOP) @ 5 g/L** alongside **Calcium Nitrate @ 3 g/L** to prevent blossom end rot and enhance fruit turgidity."""


def get_irrigation_advice(lang: str, crop: str, query: str) -> str:
    """Irrigation scheduling advice."""
    if lang == "marathi":
        return f"""💧 **पाणी व सिंचन व्यवस्थापन सल्ला ({crop})**:
1. 🚿 **ठिबक सिंचनाचा वापर**: ठिबक सिंचनाने थेट मुळांशी पाणी दिल्यास ५०% पाण्याची बचत होते व तण वाढत नाही.
2. ⏳ **सिंचनाची वेळ**: उन्हाळ्यात सकाळी ६ ते ९ किंवा संध्याकाळी ५ नंतरच पाणी द्या.
3. 🧪 **वाफसा तपासणी**: जमिनीतील माती हातात घेऊन लाडू बनवून पाहा; लाडू सहज फुटत असल्यास आणि हातात ओलावा जाणवत नसल्यास लगेच पाणी द्या."""
    elif lang == "hindi":
        return f"""💧 **सिंचाई एवं जल प्रबंधन परामर्श ({crop})**:
1. 🚿 **ड्रिप सिंचाई**: जड़ों के पास बूंद-बूंद सिंचाई से 50% जल की बचत होती है और फफूंद रोग नहीं फैलते।
2. ⏳ **सिंचाई का समय**: तेज धूप के समय पानी न दें; सुबह 6 से 9 बजे के बीच सिंचाई सर्वोत्तम है।
3. 🧪 **नमी परीक्षण**: मिट्टी का लड्डू बनाकर नमी जांचें। यदि लड्डू भुरभुरा होकर बिखर जाए तो तुरंत पानी लगाएं।"""
    elif lang == "hinglish":
        return f"""💧 **Irrigation & Water Management ({crop})**:
1. 🚿 **Drip System**: Direct root zone me drip se paani lagayein taaki fungal disease na faile.
2. ⏳ **Best Timing**: Subah 6-9 AM ke beech pani dein, dhoop me watering avoid karein.
3. 🧪 **Moisture Check**: Soil ki 2-inch layer sookhne ke baad hi light irrigation dein."""
    else:
        return f"""💧 **Scientific Irrigation & Water Management ({crop})**:
1. 🚿 **Micro-Irrigation**: Implement drip fertigation to conserve 45-50% water and avoid leaf-wetness fungal vectors.
2. ⏳ **Diurnal Timing**: Irrigate exclusively between 6:00 AM - 9:00 AM to minimize evapotranspirative losses.
3. 🧪 **Tensiometer / Ball Test**: Maintain root zone soil moisture at 65-70% of available field capacity."""


def get_govt_schemes_advice(lang: str, crop: str, query: str) -> str:
    """Government agricultural schemes and subsidies."""
    if lang == "marathi":
        return f"""🏛️ **शेतकऱ्यांसाठी शासकीय योजना व अनुदान माहिती**:

1. 💳 **PM-किसान सन्मान निधी (PM-KISAN)**:
   - पात्र शेतकऱ्यांना दरवर्षी ₹६,००० (₹२,००० चे तीन हप्ते) थेट बँक खात्यात जमा केले जातात.
2. 🛡️ **पंतप्रधान पीक विमा योजना (PMFBY)**:
   - नैसर्गिक आपत्ती, दुष्काळ किंवा अतिवृष्टीमुळे पिकाचे नुकसान झाल्यास केवळ १.५% ते २% प्रीमियमवर पूर्ण विमा भरपाई मिळते.
3. 💧 **सूक्ष्म सिंचन योजना (महाडीबीटी अनुदान)**:
   - ठिबक आणि तुषार सिंचनासाठी लहान व सीमांत शेतकऱ्यांना ७०% ते ८०% शासकीय अनुदान मिळते.
4. ☀️ **PM कुसुम योजना**: शेतात सोलर कृषी पंप बसवण्यासाठी ९०% पर्यंत अनुदान उपलब्ध आहे.
5. 📞 **किसान कॉल सेंटर हेल्पलाइन**: १८००-१८०-१५५१ वर मोफत कॉल करून शास्त्रज्ञांचा सल्ला मिळवा."""

    elif lang == "hindi":
        return f"""🏛️ **प्रमुख सरकारी कृषि योजनाएं एवं सब्सिडी विवरण**:

1. 💳 **पीएम-किसान सम्मान निधि (PM-KISAN)**:
   - सभी पात्र किसान परिवारों को प्रति वर्ष ₹6,000 की वित्तीय सहायता (₹2,000 की 3 किस्तों में) सीधे DBT द्वारा मिलती है।
2. 🛡️ **प्रधानमंत्री फसल बीमा योजना (PMFBY)**:
   - बेमौसम बारिश, सूखा या ओलावृष्टि से फसल नुकसान पर न्यूनतम प्रीमियम (खरीफ 2%, रबी 1.5%) पर पूरा बीमा क्लेम।
3. 💧 **प्रति बूंद अधिक फसल (Per Drop More Crop - ड्रिप सब्सिडी)**:
   - ड्रिप एवं स्प्रिंकलर सिंचाई सिस्टम लगाने पर 55% से 80% तक की भारी सरकारी सब्सिडी।
4. ☀️ **पीएम कुसुम (PM-KUSUM) सोलर पंप योजना**:
   - खेतों में सौर ऊर्जा संचालित पंप लगाने हेतु 90% तक केंद्रीय एवं राज्य अनुदान।
5. 📞 **किसान टोल फ्री हेल्पलाइन**: किसी भी सहायता हेतु **1800-180-1551** पर संपर्क करें।"""

    elif lang == "hinglish":
        return f"""🏛️ **Government Agricultural Schemes & Subsidies**:

1. 💳 **PM-KISAN**: Har saal ₹6,000 (3 installments of ₹2,000) direct bank transfer.
2. 🛡️ **PM Fasal Bima Yojana (PMFBY)**: Aandhi, toofan ya baarish se fasal damage hone par full insurance protection.
3. 💧 **Drip Irrigation Subsidy**: Drip lagane par government se 70-80% subsidy milti hai.
4. ☀️ **PM-KUSUM Solar Pump**: Khet me solar pump lagane par subsidized support.
5. 📞 **Kisan Helpline**: **1800-180-1551** (Toll Free)."""

    else:
        return f"""🏛️ **Government Agricultural Welfare Schemes & Subsidies**:

1. 💳 **PM-KISAN Scheme**: Direct income support of ₹6,000 per annum credited in 3 equal tranches directly to verified farmer bank accounts.
2. 🛡️ **Pradhan Mantri Fasal Bima Yojana (PMFBY)**: Comprehensive risk cover against non-preventable natural perils at nominal farmer premiums (1.5% - 2.0%).
3. 💧 **Per Drop More Crop (Micro-Irrigation Subsidy)**: Financial subsidy assistance ranging from 55% to 80% for drip and sprinkler installations.
4. ☀️ **PM-KUSUM Solar Agriculture Scheme**: Standalone solar irrigation pump installations subsidized up to 90% via joint central-state provisions.
5. 📞 **Kisan Call Centre**: Toll-free agricultural scientist advisory at **1800-180-1551**."""


def get_organic_farming_advice(lang: str, crop: str, query: str) -> str:
    """Organic and natural farming recipes."""
    if lang == "marathi":
        return f"""🌿 **सेंद्रिय व नैसर्गिक शेती पद्धती ({crop})**:

1. 🥛 **जीवामृत तयार करण्याची कृती**:
   - २०० लिटर पाण्यात १० किलो देशी गायीचे शेण + १० लिटर गोमूत्र + २ किलो गूळ + २ किलो डाळीचे पीठ (बेसन) + एक मूठ शेतातील जिवंत माती एकत्र करून ४८ तास सावलीत ठेवा.
   - हे जीवामृत एकरी २०० लिटर सिंचनासोबत द्या, ज्यामुळे जमिनीतील गांडूळ व उपयुक्त जिवाणू वाढतात.
2. 🍃 **दशपर्णी अर्क (सेंद्रिय कीटकनाशक)**:
   - कडुनिंब, घाणेरी, धोतरा, करंज, पपई, रुई, एरंड यांसारख्या १० कडू वनस्पतींच्या पानांपासून तयार केलेला अर्क फवारा; सर्व प्रकारच्या अळ्या व मावा नष्ट होतो.
3. 🪱 **गांडूळ खत (Vermicompost)**: झाडांच्या बुंध्याभोवती प्रति झाड ५०० ग्रॅम गांडूळ खत टाका."""

    elif lang == "hindi":
        return f"""🌿 **प्राकृतिक एवं जैविक खेती मार्गदर्शिका ({crop})**:

1. 🥛 **जीवामृत बनाने की सरल विधि**:
   - 200 लीटर पानी में 10 किलो देसी गाय का गोबर + 10 लीटर गोमूत्र + 2 किलो गुड़ + 2 किलो बेसन + 1 मुट्ठी खेत की सजीव मिट्टी मिलाकर 48 घंटे छांव में रखें।
   - यह 1 एकड़ के लिए बेहतरीन जैविक अमृत है, जो मिट्टी की उर्वरता को दोगुना करता है।
2. 🍃 **दशपर्णी अर्क / नीमास्त्र (प्राकृतिक कीटनाशक)**:
   - नीम, धतूरा, मदार, करंज आदि कड़वे पत्तों का अर्क बनाकर 10 दिन में एक बार स्प्रे करें। रस चूसक कीट तुरंत भाग जाते हैं।
3. 🪱 **वर्मीकम्पोस्ट (केंचुआ खाद)**: बुवाई व फूल आते समय 1 टन प्रति एकड़ वर्मीकम्पोस्ट का प्रयोग करें।"""

    elif lang == "hinglish":
        return f"""🌿 **Organic & Natural Farming Solutions ({crop})**:

1. 🥛 **Jeevamrut**: 200L water + 10kg desi cow dung + 10L gomutra + 2kg jaggery + 2kg besan. 48 hours ferment karke irrigation ke sath dein.
2. 🍃 **Dashparni Ark & Neemastra**: Keedo se bachav ke liye natural herbal spray use karein.
3. 🪱 **Vermicompost**: Mitti ki health ke liye per acre 1 ton kेंचुआ khad use karein."""

    else:
        return f"""🌿 **Zero-Budget Natural & Organic Farming Directive ({crop})**:

1. 🥛 **Bio-Formulation (Jeevamrut)**: Ferment 10 kg indigenous cow dung, 10 L cow urine, 2 kg organic jaggery, 2 kg pulse flour, and virgin rhizospheric soil in 200 L water for 48 hours. Apply @ 200 L/acre via irrigation.
2. 🍃 **Botanical Pesticide (Dashparni Extract)**: Decoction of 10 bitter botanical leaves (Azadirachta, Pongamia, Calotropis) provides broad-spectrum protection against chewing and sucking pests.
3. 🪱 **Enriched Vermicompost**: Apply 2.5 tonnes/ha to enhance soil cation exchange capacity and microbial diversity."""


def get_greeting_response(lang: str, crop: str) -> str:
    """Warm, culturally respectful greeting introducing Krishi AI Doctor."""
    if lang == "marathi":
        return f"""🌾 **नमस्कार शेतकरी बंधूंनो आणि भगिनींनो!**

मी **क्रॉपगार्ड कृषी एआय डॉक्टर (Krishi AI Advisor)** आहे. मी तुम्हाला पुढील विषयांवर २४ तास मदत करू शकतो:

1. 🔬 **पिकांवरील रोग व कीड ओळख व उपाय** (उदा. करपा, पिवळे पाने, पांढरी माशी)
2. 💰 **बाजारभाव, माल विक्री व जास्तीत जास्त नफा मिळवण्याचे मार्ग** (e-NAM, APMC)
3. 🌦️ **थेट हवामान अंदाज, पाऊस व तापमान संरक्षण**
4. 🌿 **रासायनिक व सेंद्रिय खत व्यवस्थापन (NPK, जीवामृत)**
5. 🏛️ **सरकारी कृषी योजना व सबसिडी माहिती**

तुम्हाला {crop} किंवा इतर कोणत्याही पिकाबद्दल काय विचारायचे आहे? खाली टाईप करा किंवा माइकवर बोला!"""

    elif lang == "hindi":
        return f"""🌾 **नमस्ते किसान भाइयों और बहनों!**

मैं **क्रॉपगार्ड कृषी एआई सलाहकार (Krishi AI Doctor)** हूँ। मैं आपकी फसल की सुरक्षा और बेहतर उपज के लिए 24x7 उपलब्ध हूँ।

आप मुझसे निम्नलिखित विषयों पर कभी भी पूछ सकते हैं:
1. 🔬 **फसल के रोग एवं कीट प्रबंधन** (जैसे झुलसा, पीले पत्ते, सफेद मक्खी, सुंडी)
2. 💰 **मंडी भाव, फसल बिक्री एवं मुनाफा बढ़ाने की तकनीक** (e-NAM, ग्रेडिंग)
3. 🌦️ **सटीक मौसम पूर्वानुमान एवं बारिश अलर्ट**
4. 🌿 **संतुलित खाद, उर्वरक एवं जैविक पोषण चार्ट**
5. 🏛️ **सरकारी सब्सिडी एवं फसल बीमा योजनाएं**

आपको {crop} या किसी अन्य फसल से संबंधित क्या सहायता चाहिए? कृपया नीचे लिखें या माइक से बोलें!"""

    elif lang == "hinglish":
        return f"""🌾 **Namaste Kisan Bhai!**

Main **CropGuard Krishi AI Doctor** hoon. Main aapki fasal ki safety aur jyada munafa kamane ke liye 24x7 ready hoon.

Aap mujhse pooch sakte hain:
1. 🔬 **Fasal ke rog & keede ke upchar** (Blight, Peele patte, Keede)
2. 💰 **Mandi me fasal bechna & extra profit kamana** (Grading, e-NAM)
3. 🌦️ **Live Weather, Barish & Temperature alerts**
4. 🌿 **Khaad, NPK & Organic nutrition**
5. 🏛️ **Government schemes & subsidies**

Aapko {crop} ya kisi bhi crop ke baare me kya janna hai? Type karein ya mic se bolein!"""

    else:
        return f"""🌾 **Hello and Welcome to CropGuard Krishi AI!**

I am your 24/7 **AI Agronomic Consultant & Plant Doctor**. I am here to assist you with:

1. 🔬 **Crop Disease & Pest Diagnostics** (Blights, Chlorosis, Sucking Insects, Borers)
2. 💰 **Market Intelligence, Grading & Mandi Profit Maximization** (e-NAM, FPO aggregation)
3. 🌦️ **Real-Time Weather Forecasts & Precipitation Alerts**
4. 🌿 **Precision Fertilizer Schedules & Organic Bio-Inputs** (NPK, Micronutrients, Jeevamrut)
5. 🏛️ **Government Subsidies & PMFBY Crop Insurance Schemes**

How can I assist you today with your {crop} or field operations?"""


def get_general_agronomic_advice(lang: str, crop: str, query: str) -> str:
    """General agronomic fallback advice."""
    if lang == "marathi":
        return f"""🌱 **कृषी सल्ला ({crop})**: "{query}"

🔍 **तपासणी मुद्दे**:
- झाडाच्या पानांखाली बुरशी, काळे-तपकिरी डाग किंवा रस शोषक कीड (पांढरी माशी/मावा) आहे का ते तपासा.
- जमिनीतील ओलावा तपासा; पाणी साचू देऊ नका.

💊 **मार्गदर्शन**:
- **बुरशी संरक्षणासाठी**: *मॅन्कोझेब ७५% WP (२.५ ग्रॅम/लिटर)* किंवा सेंद्रिय *ट्रायकोडर्मा विरिडी (५ ग्रॅम/लिटर)* चा फवारा द्या.
- **वाढ व पोषणासाठी**: *१९-१९-१९ (५ ग्रॅम/लिटर)* फवारा.
- **कीड संरक्षणासाठी**: ०.५% कडुनिंब तेल (५ मिली/लिटर) फवारा.

💧 **सिंचन**: सकाळी लवकर मुळांपाशी पाणी द्या."""

    elif lang == "hindi":
        return f"""🌱 **कृषि वैज्ञानिक परामर्श ({crop})**: "{query}"

🔍 **निरीक्षण बिंदु**:
- पत्तियों की निचली सतह पर फफूंद, काले-भूरे धब्बे या रस चूसक कीटों की जांच करें।
- मिट्टी में अत्यधिक जलभराव से बचें और उचित वायु संचार रखें।

💊 **अनुशंसित कार्य योजना**:
- **फफूंद सुरक्षा**: *मैंकोजेब 75% WP (2.5 ग्राम/लीटर)* या जैविक *ट्राइकोडर्मा विरिडी (5 ग्राम/लीटर)* का छिड़काव करें।
- **वृद्धि एवं पोषण**: *NPK 19-19-19 (5 ग्राम/लीटर)* का फोलियर स्प्रे दें।
- **कीट रोकथाम**: 0.5% नीम तेल (5 मिली/लीटर) का छिड़काव करें।

💧 **सिंचाई**: सुबह के समय केवल जड़ों के पास पानी दें।"""

    elif lang == "hinglish":
        return f"""🌱 **Krishi Agronomic Advice ({crop})**: "{query}"

🔍 **Checklist**:
- Patton ke neeche fafund, brown spots ya keedo ki jaanch karein.
- Mitti me drainage clear rakhein taaki paani jam na ho.

💊 **Prescribed Actions**:
- **Fungal Protection**: *Mancozeb 75% WP (2.5g/L)* ya *Trichoderma* (5g/L) spray karein.
- **Growth & Nutrition**: *NPK 19-19-19 (5g/L)* ka foliar spray dein.
- **Pest Prevention**: 0.5% Neem Oil (5ml/L) spray karein.

💧 **Watering**: Subah ke waqt jado me pani dein."""

    else:
        return f"""🌱 **Agronomic Advisory Directive ({crop})**: "{query}"

🔍 **Diagnostic Checklist**:
- Inspect lower foliar surfaces for fungal sporulation, necrotic lesions, and sucking insect colonies.
- Ensure soil rhizosphere has adequate aeration and free drainage.

💊 **Prescribed Interventions**:
- **Fungal Safeguard**: Spray *Mancozeb 75% WP @ 2.5 g/L* or bio-control *Trichoderma viride @ 5 g/L*.
- **Foliar Nutrition**: Apply balanced water-soluble *NPK 19-19-19 @ 5 g/L*.
- **Pest Repellent**: Apply 0.5% Cold-Pressed Neem Oil @ 5 ml/L.

💧 **Irrigation**: Deliver targeted root-zone watering during early morning hours."""
