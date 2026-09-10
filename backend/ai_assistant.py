import os
import re
from datetime import datetime

try:
    from .weather_engine import fetch_weather_forecast, generate_crop_weather_alerts, resolve_coordinates
except ImportError:
    from weather_engine import fetch_weather_forecast, generate_crop_weather_alerts, resolve_coordinates

SYSTEM_PROMPT_BASE = """You are CropGuard AI, an expert agricultural scientist, plant doctor, and weather intelligence advisor (Krishi Salahkar) communicating with farmers.

Core Directives:
1. Provide accurate, practical, and farmer-friendly advice on crops, plant diseases, pests, fertilizers, soil, watering, and weather-driven crop protection.
2. Structure your answers clearly using these sections whenever relevant:
   🌱 **Problem / समस्या**
   🔍 **Possible Cause / सम्भावित कारण**
   ⚠️ **Symptoms / लक्षण**
   💊 **Recommended Treatment / उपचार (रासायनिक)**
   💧 **Watering & Weather / सिंचाई व मौसम**
   🌿 **Fertilizer / खाद एवं पोषण**
   🛡️ **Prevention / रोकथाम एवं बचाव**
   📈 **Recovery / फसल सुधार**
3. When weather questions are asked, use the actual weather forecast data provided in context. Never invent weather numbers.
4. When details like plant age, pot vs field, or watering frequency are missing, ask a short, relevant follow-up question.
5. Language Rules:
   - If user wrote in Devanagari Hindi, respond in pure, natural Devanagari Hindi.
   - If user wrote in English, respond in clear, structured English.
   - If user wrote in Hinglish (Roman Hindi), respond in natural, friendly Hinglish.
"""

def detect_language(text: str, user_pref: str = "auto") -> str:
    """Detect whether query is Hindi (Devanagari), Hinglish (Roman Hindi), or English."""
    if user_pref and user_pref.lower() in ["english", "hindi", "hinglish"]:
        return user_pref.lower()

    if re.search(r'[\u0900-\u097F]', text):
        return "hindi"

    t = text.lower().strip()
    hinglish_markers = [
        "hai", "hain", "kya", "kaise", "kare", "karein", "karu", "kru", "raha", "rahe", "rahi",
        "mere", "meri", "mera", "paudha", "paudhe", "patte", "patta", "patti", "peele", "peela",
        "kala", "kale", "mitti", "pani", "paani", "khaad", "khad", "keede", "kida", "fasal",
        "tamatar", "aloo", "alu", "chawal", "dhan", "gehu", "mirch", "sukh", "daag", "dhabbe",
        "dawa", "dawai", "upay", "bhai", "namaste", "batao", "bataiye", "kitna", "kab", "kyu", "kyun",
        "nahi", "ho", "gaye", "badh", "wale", "neeche", "upar", "barish", "baarish", "garmi", "hawa", "thand"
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

    # 1. Rain questions: "kal barish hogi kya", "will it rain", "kitni barish hogi"
    if any(k in q_low for k in ["barish", "baarish", "rain", "precipitation", "बारिश", "बरसात", "वर्षा"]):
        if tom_rain_prob >= 50 or tom_precip >= 5.0:
            if lang == "marathi":
                return f"""🌦️ **हवामान अंदाज ({loc_name})**:
होय, तुमच्या भागात उद्या **{tom_rain_prob}% पावसाची शक्यता** आहे (अपेक्षित पाऊस: {tom_precip} मिमी).

🌾 **{user_crop} पिकासाठी सल्ला**:
1. **पाणी देणे थांबवा**: आज आणि उद्या कोणतेही अतिरिक्त सिंचन करू नका.
2. **पाण्याचा निचरा तपासा**: शेतात पाणी साचू नये म्हणून निचरा नाल्या मोकळ्या करा.
3. **खत व फवारणी टाळा**: पावसापूर्वी युरिया खत किंवा औषध फवारणी करू नका, अन्यथा ते वाहून जाईल.
4. **पावसानंतर काळजी**: पानांवर करपा किंवा डाग आढळल्यास प्रतिबंधात्मक उपाय करा."""
            elif lang == "hindi":
                return f"""🌦️ **मौसम पूर्वानुमान ({loc_name})**:
हाँ, आपके क्षेत्र में कल **{tom_rain_prob}% बारिश की संभावना** है (अनुमानित वर्षा: {tom_precip} मिमी, मौसम: {tom.get('condition_hindi', 'बारिश')})।

🌾 **{user_crop} फसल हेतु सलाह**:
1. **सिंचाई रोकें**: आज और कल किसी भी प्रकार की अतिरिक्त सिंचाई न करें।
2. **जल निकासी (Drainage)**: खेत के पानी निकास नालियों की जांच कर लें ताकि जलभराव (waterlogging) न हो।
3. **दवा/खाद न छिड़कें**: बारिश से पहले यूरिया या कीटनाशक न डालें, अन्यथा दवा धुल जाएगी।
4. **बारिश के बाद**: पत्तियों पर फफूंद (Blight) के लक्षणों की निगरानी करें।"""

            elif lang == "hinglish":
                return f"""🌦️ **Weather Forecast ({loc_name})**:
Haan, aapke selected area me kal **{tom_rain_prob}% baarish ki sambhavna hai** (Expected Rain: {tom_precip} mm, Condition: {tom_cond})।

🌾 **{user_crop} Fasal ke liye Advice**:
1. **Pani na dein**: Aaj aur kal koi extra irrigation na karein taaki mitti me zyada nami na ho.
2. **Drainage check karein**: Khet me paani nikalne ke raste saaf rakhein taaki waterlogging na ho.
3. **Khad/Spray rokein**: Baarish se pehle Urea ya fungicide spray na karein taaki dawa wash na ho.
4. **Baarish ke baad**: Patton par fungal daag check karein aur zaroorat padne par Mancozeb ka preventative spray karein."""

            else:
                return f"""🌦️ **Weather Forecast ({loc_name})**:
Yes, there is a **{tom_rain_prob}% chance of rain** tomorrow with approximately {tom_precip} mm precipitation expected ({tom_cond}).

🌾 **Agricultural Advice for {user_crop}**:
1. **Halt Irrigation**: Avoid irrigating the field today and tomorrow to prevent saturated soil conditions.
2. **Check Drainage**: Ensure field drainage outlets are clear to prevent standing water and root asphyxiation.
3. **Delay Fertilizer/Sprays**: Do not apply granular fertilizer or foliar fungicides immediately before rain to avoid runoff.
4. **Post-Rain Monitoring**: Inspect lower leaves for water-soaked fungal spots once the weather clears."""

        else:
            if lang == "marathi":
                return f"""🌤️ **हवामान अंदाज ({loc_name})**:
उद्या तुमच्या भागात मुसळधार पावसाची शक्यता **फारच कमी ({tom_rain_prob}%)** आहे. हवामान कोरडे/अंशतः ढगाळ राहील (कमाल तापमान: {tom_temp}°C).

🌾 **सल्ला**: तुम्ही नियमित पाणी व्यवस्थापन आणि ठरलेली कामे सुरू ठेवू शकता."""
            elif lang == "hindi":
                return f"""🌤️ **मौसम पूर्वानुमान ({loc_name})**:
कल आपके क्षेत्र में भारी बारिश की संभावना **बहुत कम ({tom_rain_prob}%)** है। मौसम मुख्यतः **{tom.get('condition_hindi', 'साफ/आंशिक बादल')}** रहेगा (अधिकतम तापमान: {tom_temp}°C)।

🌾 **सलाह**: आप अपनी सामान्य सिंचाई और निर्धारित खाद प्रबंधन जारी रख सकते हैं।"""
            elif lang == "hinglish":
                return f"""🌤️ **Weather Forecast ({loc_name})**:
Kal aapke area me heavy rain ki sambhavna **bahut kam ({tom_rain_prob}%)** hai. Mausam **{tom_cond}** rahega (Max Temp: {tom_temp}°C).

🌾 **Advice**: Aap apni regular irrigation aur khaad schedule continue kar sakte hain."""
            else:
                return f"""🌤️ **Weather Forecast ({loc_name})**:
Low probability of significant rain tomorrow (**{tom_rain_prob}% chance**). Forecast indicates **{tom_cond}** with max temperature around {tom_temp}°C.

🌾 **Advice**: You may proceed with regular irrigation and agronomic field activities."""

    # 2. Fertilizer before rain: "kal fertilizer dalu kya", "khad dalna chahiye kya"
    if any(k in q_low for k in ["fertilizer", "khaad", "khad", "urea", "खाद"]):
        if tom_rain_prob >= 40:
            if lang == "marathi":
                return f"""⚠️ **खत व हवामान सल्ला**:
उद्या पावसाची शक्यता ({tom_rain_prob}%) असल्याने, **सध्या युरिया किंवा फवारणी खते देणे टाळा**. पाऊस थांबल्यानंतरच खते द्या."""
            elif lang == "hindi":
                return f"""⚠️ **खाद एवं मौसम सलाह**:
कल बारिश की संभावना ({tom_rain_prob}%) को देखते हुए, **अभी यूरिया या फोलियर स्प्रे न करें**। तेज बारिश से पोषक तत्व बह (leach) सकते हैं। बारिश रुकने और धूप निकलने के बाद ही खाद दें।"""
            else:
                return f"""⚠️ **Fertilizer & Weather Advisory**:
Kal baarish ki possibility ({tom_rain_prob}%) hai, isliye **aaj granular Urea ya foliar spray avoid karein** taaki khad paani ke sath wash na ho. Baarish nikalne ke baad spray karein."""
        else:
            if lang == "marathi":
                return f"""🌤️ **हवामान अंदाज ({loc_name})**:
उद्या तुमच्या भागात मुसळधार पावसाची शक्यता **फारच कमी ({tom_rain_prob}%)** आहे. हवामान कोरडे/अंशतः ढगाळ राहील (कमाल तापमान: {tom_temp}°C).

🌾 **सल्ला**: तुम्ही नियमित पाणी व्यवस्थापन आणि ठरलेली कामे सुरू ठेवू शकता."""
            elif lang == "hindi":
                return f"""✅ **खाद सलाह**: मौसम साफ रहने का अनुमान है। आप सुबह के समय NPK या निर्धारित खाद दे सकते हैं और उसके बाद हल्की सिंचाई करें।"""
            else:
                return f"""✅ **Fertilizer Advice**: Mausam anukool hai. Aap subah NPK ya prescribed khaad de sakte hain aur uske baad light watering karein."""

    # 3. Heat & Temperature: "bahut garmi hai", "high temperature"
    if any(k in q_low for k in ["garmi", "heat", "temperature", "tapman", "तापमान", "गर्मी"]):
        cur_t = cur.get("temperature", 30.0)
        if lang == "hindi":
            return f"""☀️ **तापमान प्रबंधन ({loc_name})**:
वर्तमान तापमान लगभग **{cur_t}°C** है (अधिकतम अनुमान: {tom_temp}°C)।
- **सिंचाई**: तेज धूप से पहले सुबह 6 से 9 बजे के बीच ड्रिप से पानी दें।
- **मल्चिंग**: जड़ क्षेत्र में पराली या सूखी घास की मल्चिंग करें ताकि मिट्टी की नमी सुरक्षित रहे।
- **फूल झड़ने से बचाव**: शाम को बोरोन (1 ग्राम/लीटर) का स्प्रे करें।"""
        else:
            return f"""☀️ **Heat Management ({loc_name})**:
Current temperature is around **{cur_t}°C** (Forecast max: {tom_temp}°C).
- **Irrigation**: Water early in the morning (6-9 AM) via drip so root zones stay moist.
- **Mulching**: Apply organic mulch around base to conserve soil moisture.
- **Blossom Drop Prevention**: Spray Boron (1g/L) during evening to minimize heat stress."""

    # 4. Strong Wind: "tez hawa", "wind", "हवा"
    if any(k in q_low for k in ["hawa", "wind", "storm", "हवा", "आंधी"]):
        w_spd = cur.get("wind_speed", 12.0)
        if lang == "hindi":
            return f"""💨 **हवा की गति ({loc_name})**:
वर्तमान में हवा की गति **{w_spd} किमी/घंटा** है। 
- टमाटर व मिर्च के पौधों को लकड़ी/बांस के सहारे से सहारा दें ताकि पौधे गिरे नहीं।
- तेज हवा के दौरान किसी भी कीटनाशक का फोलियर स्प्रे न करें।"""
        else:
            return f"""💨 **Wind Advisory ({loc_name})**:
Current wind speed is **{w_spd} km/h**.
- Provide bamboo staking support for tall tomato, chilli, and brinjal plants to prevent lodging.
- Avoid spraying pesticides or foliar sprays during high winds to prevent drift."""

    return None


def generate_ai_response(
    user_message: str,
    conversation_history: list = None,
    language_pref: str = "auto",
    image_context: str = None,
    user_profile: dict = None
) -> str:
    """
    Generate agricultural and weather-intelligent responses across Hindi, Hinglish, and English.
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
    weather_keywords = ["barish", "baarish", "rain", "weather", "mausam", "garmi", "heat", "temperature", "hawa", "wind", "thand", "cold", "मौसम", "बारिश", "गर्मी", "तापमान"]
    if any(re.search(r'\b' + re.escape(w) + r'\b', cleaned.lower()) for w in weather_keywords):
        weather_ans = answer_weather_question(cleaned, detected_lang, weather_ctx, user_crop)
        if weather_ans:
            return weather_ans

    # 2. External Gemini API if configured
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
            if detected_lang == "hindi":
                lang_instruct = "Respond strictly in clear, natural Devanagari HINDI (हिन्दी)."
            elif detected_lang == "hinglish":
                lang_instruct = "Respond in friendly, natural HINGLISH (Hindi written using English/Roman alphabets)."
            else:
                lang_instruct = "Respond in clear, structured ENGLISH."

            weather_summary = f"Location: {user_loc}. Current Temp: {weather_ctx['current']['temperature']}C, Condition: {weather_ctx['current']['condition']}, Rain Chance Tomorrow: {weather_ctx['forecast'][1]['rain_chance'] if len(weather_ctx['forecast'])>1 else 10}%. Farmer Main Crop: {user_crop}."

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

    # 3. Domain Matcher
    q_lower = cleaned.lower()

    if any(k in q_lower for k in ["peele", "peela", "yellow", "pilapan", "chlorosis", "पीले", "पीला", "पीली", "पीलापन"]):
        return generate_structured_response(detected_lang, "yellow_leaves", cleaned)
    
    if any(k in q_lower for k in ["brown", "kala", "kale", "daag", "dhabbe", "spots", "blight", "jhulsa", "karpa", "धब्बे", "दाग", "झुलसा", "काले", "भूरे", "ब्लाइट"]):
        return generate_structured_response(detected_lang, "blight_spots", cleaned)

    if any(k in q_lower for k in ["keede", "kida", "pests", "insects", "aphid", "whitefly", "mite", "sundi", "thrips", "कीड़े", "कीट", "माहू", "सुंडी", "मक्खी"]):
        return generate_structured_response(detected_lang, "pests", cleaned)

    if any(k in q_lower for k in ["khaad", "khad", "fertilizer", "urea", "dap", "potash", "npk", "खाद", "उर्वरक", "यूरिया", "पोटाश", "पोषण"]):
        return generate_structured_response(detected_lang, "fertilizer", cleaned)

    return generate_structured_response(detected_lang, "general", cleaned)


def generate_structured_response(lang: str, topic: str, user_query: str) -> str:
    """Standard structured agronomic advice."""
    if topic == "yellow_leaves":
        if lang == "hindi":
            return """🌱 **समस्या (Problem)**: पत्तियों का पीला पड़ना (Chlorosis / Yellowing)

🔍 **सम्भावित कारण (Possible Causes)**:
1. **नाइट्रोजन की कमी**: निचली पुरानी पत्तियां पहले पीली होती हैं।
2. **अधिक पानी / जलभराव**: जड़ क्षेत्र में अत्यधिक नमी।
3. **अर्ली ब्लाइट फफूंद**: पीलेपन के साथ गोल भूरे छल्लेदार धब्बे।
4. **सफेद मक्खी / लीफ कर्ल वायरस**: पत्तियां मुड़कर पीली होना।

💊 **उपचार (Recommended Action)**:
- फंगल धब्बों पर **मैंकोजेब 75% WP (2.5 ग्राम/लीटर)** स्प्रे करें।
- चूसक कीटों पर **इमिडाक्लोप्रिड 17.8% SL (0.5 मिली/लीटर)** या नीम का तेल (5ml/L) छिड़कें।
- **NPK 19-19-19 (5 ग्राम/लीटर)** का फोलियर स्प्रे दें।

💧 **सिंचाई**: मिट्टी की ऊपरी 2 इंच परत सूखने पर ही सुबह जड़ों में पानी दें।"""

        elif lang == "hinglish":
            return """🌱 **Problem**: Patton ka Peela hona (Yellow Leaves / Chlorosis)

🔍 **Possible Causes (Kaaran)**:
1. **Nitrogen ki kami**: Purane neeche ke patte pehle peele hote hain.
2. **Zyada Pani**: Jado me oxygen na milna.
3. **Early Blight Fungus**: Patton par concentric brown chhalle banna.
4. **Whitefly / Leaf Curl Virus**: Patte mudkar peele hona.

💊 **Recommended Action**:
- Fungal spots par **Mancozeb 75% WP (2.5g/L)** ka chhidkaw karein.
- Keedo ke liye **Imidacloprid 17.8% SL (0.5ml/L)** ya 0.5% Neem Oil spray karein.
- **NPK 19-19-19 (5g/L)** ka foliar spray dein.

💧 **Watering**: Subah ke waqt jado me pani dein; geeli mitti me pani na lagayein."""

        else:
            return """🌱 **Problem**: Foliar Chlorosis / Yellowing Leaves

🔍 **Possible Causes**:
1. **Nitrogen Deficiency**: Lower leaves yellow first as mobile nitrogen moves to new shoots.
2. **Over-Watering / Poor Drainage**: Saturated roots cannot absorb oxygen.
3. **Early Blight Fungus**: Target-like brown concentric lesions on foliage.
4. **Sucking Pests / Virus**: Whitefly infestation causing leaf curling.

💊 **Recommended Action**:
- Spray **Mancozeb 75% WP @ 2.5g/L** or **Copper Oxychloride @ 3g/L**.
- Apply **Imidacloprid 17.8% SL @ 0.5ml/L** or 0.5% Neem Oil for pest vectors.
- Foliar spray of balanced **NPK 19-19-19 @ 5g/L**.

💧 **Watering**: Allow top 2 inches of soil to dry before irrigating at root zones."""

    if topic == "blight_spots":
        if lang == "hindi":
            return """🌱 **समस्या (Problem)**: पत्तियों पर काले/भूरे धब्बे एवं झुलसा (Blight)

💊 **उपचार (Recommended Action)**:
- **अर्ली ब्लाइट**: **मैंकोजेब 75% WP (2.5g/L)** या **एजोक्सीस्ट्रोबिन 23% SC (1ml/L)** स्प्रे करें।
- **लेट ब्लाइट**: **मेटालेक्सिल + मैंकोजेब (2.5g/L)** तुरंत छिड़कें।
- **जैविक**: *ट्राइकोडर्मा विरिडी* (5g/L) या खट्टी छाछ + हींग का घोल स्प्रे करें।
- **सिंचाई**: 2-3 दिन पानी रोकें और ग्रसित पत्तियां तोड़कर नष्ट करें।"""
        elif lang == "hinglish":
            return """🌱 **Problem**: Patton par Kale/Brown Daag aur Jhulsa (Early & Late Blight)

💊 **Recommended Action**:
- **Early Blight**: **Mancozeb 75% WP (2.5g/L)** ya **Azoxystrobin (1ml/L)** spray karein.
- **Late Blight**: **Metalaxyl + Mancozeb (2.5g/L)** turant chhidkein.
- **Organic**: *Trichoderma viride* (5g/L) ya 10% Khatti Chaas spray karein.
- **Watering**: 2-3 din pani na lagayein, patto ko sookha rakhein."""
        else:
            return """🌱 **Problem**: Foliar Blight & Necrotic Lesions

💊 **Recommended Action**:
- **Early Blight**: Spray **Mancozeb 75% WP @ 2.5g/L** or **Azoxystrobin 23% SC @ 1ml/L**.
- **Late Blight**: Spray **Metalaxyl 8% + Mancozeb 64% WP @ 2.5g/L** immediately.
- **Bio-Control**: Spray *Trichoderma viride* @ 5g/L or Copper Hydroxide @ 2g/L.
- **Watering**: Avoid overhead irrigation; allow soil surface to dry."""

    if lang == "hindi":
        return f"""🌱 **कृषि सलाह**: "{user_query}"

🔍 **निरीक्षण बिंदु**: पत्तियों के नीचे सफेद फफूंद, काले धब्बे या रस चूसक कीटों की जांच करें।
💊 **अनुशंसित स्प्रे**: फफूंद सुरक्षा हेतु **मैंकोजेब 75% WP (2.5g/L)** और पोषण हेतु **NPK 19-19-19 (5g/L)** दें।
💧 **सिंचाई**: सुबह के समय जड़ों में पानी दें।"""
    elif lang == "hinglish":
        return f"""🌱 **Krishi Advice for: "{user_query}"**

🔍 **Checklist**: Patton ke neeche fafund, brown spots ya keede check karein.
💊 **Recommended Spray**: Fungus ke liye **Mancozeb 75% WP (2.5g/L)** aur growth ke liye **NPK 19-19-19 (5g/L)** ka spray dein.
💧 **Watering**: Subah ke waqt jado me pani dein."""
    else:
        return f"""🌱 **Agronomic Advice for: "{user_query}"**

🔍 **Checklist**: Inspect foliage for fungal lesions, chlorosis, and sucking pests.
💊 **Recommended Spray**: Apply **Mancozeb 75% WP @ 2.5g/L** for fungal protection and **NPK 19-19-19 @ 5g/L** for nutrition.
💧 **Watering**: Irrigate during early morning hours directly at the root zone."""
