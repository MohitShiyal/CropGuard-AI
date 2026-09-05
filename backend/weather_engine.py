import os
import json
import uuid
import urllib.request
import urllib.parse
from datetime import datetime

INDIAN_HUBS = {
    "nashik": {"lat": 19.9975, "lon": 73.7898, "name": "Nashik, Maharashtra"},
    "pune": {"lat": 18.5204, "lon": 73.8567, "name": "Pune, Maharashtra"},
    "nagpur": {"lat": 21.1458, "lon": 79.0882, "name": "Nagpur, Maharashtra"},
    "karnal": {"lat": 29.6857, "lon": 76.9905, "name": "Karnal, Haryana"},
    "ludhiana": {"lat": 30.9010, "lon": 75.8573, "name": "Ludhiana, Punjab"},
    "surat": {"lat": 21.1702, "lon": 72.8311, "name": "Surat, Gujarat"},
    "ahmedabad": {"lat": 23.0225, "lon": 72.5714, "name": "Ahmedabad, Gujarat"},
    "indore": {"lat": 22.7196, "lon": 75.8577, "name": "Indore, Madhya Pradesh"},
    "guntur": {"lat": 16.3067, "lon": 80.4365, "name": "Guntur, Andhra Pradesh"},
    "jaipur": {"lat": 26.9124, "lon": 75.7873, "name": "Jaipur, Rajasthan"},
    "varanasi": {"lat": 25.3176, "lon": 82.9739, "name": "Varanasi, Uttar Pradesh"},
    "patna": {"lat": 25.5941, "lon": 85.1376, "name": "Patna, Bihar"},
    "hyderabad": {"lat": 17.3850, "lon": 78.4867, "name": "Hyderabad, Telangana"},
    "bengaluru": {"lat": 12.9716, "lon": 77.5946, "name": "Bengaluru, Karnataka"},
}

WMO_CODE_MAP = {
    0: {"condition": "Clear Sky", "icon": "sun", "hindi": "साफ मौसम"},
    1: {"condition": "Mainly Clear", "icon": "sun-cloud", "hindi": "हल्के बादल"},
    2: {"condition": "Partly Cloudy", "icon": "cloud-sun", "hindi": "आंशिक बादल"},
    3: {"condition": "Overcast", "icon": "cloud", "hindi": "घने बादल"},
    45: {"condition": "Foggy", "icon": "cloud-fog", "hindi": "कोहरा"},
    48: {"condition": "Depositing Rime Fog", "icon": "cloud-fog", "hindi": "घना कोहरा"},
    51: {"condition": "Light Drizzle", "icon": "cloud-drizzle", "hindi": "हल्की बूंदाबांदी"},
    53: {"condition": "Moderate Drizzle", "icon": "cloud-drizzle", "hindi": "बूंदाबांदी"},
    55: {"condition": "Dense Drizzle", "icon": "cloud-rain", "hindi": "तेज बूंदाबांदी"},
    61: {"condition": "Slight Rain", "icon": "cloud-rain", "hindi": "हल्की बारिश"},
    63: {"condition": "Moderate Rain", "icon": "cloud-rain", "hindi": "मध्यम बारिश"},
    65: {"condition": "Heavy Rain", "icon": "cloud-lightning", "hindi": "भारी बारिश"},
    80: {"condition": "Rain Showers", "icon": "cloud-rain", "hindi": "बारिश की बौछारें"},
    81: {"condition": "Heavy Rain Showers", "icon": "cloud-lightning", "hindi": "तेज बौछारें"},
    95: {"condition": "Thunderstorm", "icon": "cloud-lightning", "hindi": "गरज-चमक के साथ बारिश"},
}

def resolve_coordinates(location_name: str) -> tuple[float, float, str]:
    """Resolve location string to latitude, longitude and standard display name."""
    if not location_name:
        return 19.9975, 73.7898, "Nashik, Maharashtra"

    cleaned = location_name.lower().strip()
    for key, val in INDIAN_HUBS.items():
        if key in cleaned:
            return val["lat"], val["lon"], val["name"]

    try:
        query_enc = urllib.parse.quote(location_name.strip())
        geo_url = f"https://geocoding-api.open-meteo.com/v1/search?name={query_enc}&count=1&language=en&format=json"
        req = urllib.request.Request(geo_url, headers={"User-Agent": "CropGuardAI/2.0"})
        with urllib.request.urlopen(req, timeout=3) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            results = data.get("results")
            if results and len(results) > 0:
                first = results[0]
                lat = float(first.get("latitude", 19.9975))
                lon = float(first.get("longitude", 73.7898))
                name = f"{first.get('name', location_name)}, {first.get('admin1', '')} {first.get('country', '')}".strip(" ,")
                return lat, lon, name
    except Exception:
        pass

    return 19.9975, 73.7898, location_name


def fetch_weather_forecast(lat: float, lon: float, location_name: str = "Your Farm") -> dict:
    """Fetch live conditions and 7-day agricultural forecast from Open-Meteo API."""
    url = (
        f"https://api.open-meteo.com/v1/forecast?"
        f"latitude={lat}&longitude={lon}&"
        f"current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,uv_index&"
        f"daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&"
        f"timezone=auto"
    )

    try:
        req = urllib.request.Request(url, headers={"User-Agent": "CropGuardAI/2.0"})
        with urllib.request.urlopen(req, timeout=6) as resp:
            data = json.loads(resp.read().decode("utf-8"))

        cur_raw = data.get("current", {})
        daily_raw = data.get("daily", {})

        cur_code = int(cur_raw.get("weather_code", 0))
        cond_meta = WMO_CODE_MAP.get(cur_code, {"condition": "Clear Sky", "icon": "sun", "hindi": "साफ मौसम"})

        current = {
            "temperature": round(float(cur_raw.get("temperature_2m", 28.0)), 1),
            "feels_like": round(float(cur_raw.get("apparent_temperature", 29.0)), 1),
            "humidity": int(cur_raw.get("relative_humidity_2m", 65)),
            "rainfall_mm": round(float(cur_raw.get("rain", 0.0)), 1),
            "rain_probability": int(daily_raw.get("precipitation_probability_max", [20])[0] if daily_raw.get("precipitation_probability_max") else 20),
            "wind_speed": round(float(cur_raw.get("wind_speed_10m", 12.0)), 1),
            "wind_direction": int(cur_raw.get("wind_direction_10m", 180)),
            "uv_index": round(float(cur_raw.get("uv_index", 6.0)), 1),
            "cloud_cover": int(cur_raw.get("cloud_cover", 20)),
            "condition": cond_meta["condition"],
            "condition_hindi": cond_meta["hindi"],
            "icon": cond_meta["icon"],
            "weather_code": cur_code,
            "location": location_name,
            "updated_at": datetime.utcnow().strftime("%I:%M %p")
        }

        daily_forecast = []
        times = daily_raw.get("time", [])
        max_temps = daily_raw.get("temperature_2m_max", [])
        min_temps = daily_raw.get("temperature_2m_min", [])
        precip_sums = daily_raw.get("precipitation_sum", [])
        precip_probs = daily_raw.get("precipitation_probability_max", [])
        codes = daily_raw.get("weather_code", [])
        winds = daily_raw.get("wind_speed_10m_max", [])

        days_name = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

        for i in range(min(7, len(times))):
            d_str = times[i]
            try:
                dt = datetime.strptime(d_str, "%Y-%m-%d")
                day_label = "Today" if i == 0 else "Tomorrow" if i == 1 else days_name[dt.weekday()]
            except Exception:
                day_label = f"Day {i+1}"

            code_val = int(codes[i]) if i < len(codes) else 0
            d_meta = WMO_CODE_MAP.get(code_val, {"condition": "Sunny", "icon": "sun", "hindi": "धूप"})

            daily_forecast.append({
                "date": d_str,
                "day": day_label,
                "temp_max": round(float(max_temps[i]), 1) if i < len(max_temps) else 30.0,
                "temp_min": round(float(min_temps[i]), 1) if i < len(min_temps) else 20.0,
                "rain_chance": int(precip_probs[i]) if i < len(precip_probs) else 0,
                "rainfall_mm": round(float(precip_sums[i]), 1) if i < len(precip_sums) else 0.0,
                "wind_max": round(float(winds[i]), 1) if i < len(winds) else 15.0,
                "condition": d_meta["condition"],
                "condition_hindi": d_meta["hindi"],
                "icon": d_meta["icon"]
            })

        return {
            "success": True,
            "location": location_name,
            "latitude": lat,
            "longitude": lon,
            "current": current,
            "forecast": daily_forecast
        }

    except Exception as e:
        return {
            "success": False,
            "error": str(e),
            "location": location_name,
            "latitude": lat,
            "longitude": lon,
            "current": {
                "temperature": 28.0,
                "feels_like": 29.5,
                "humidity": 68,
                "rainfall_mm": 0.0,
                "rain_probability": 15,
                "wind_speed": 14.0,
                "wind_direction": 210,
                "uv_index": 6.0,
                "cloud_cover": 25,
                "condition": "Partly Cloudy",
                "condition_hindi": "आंशिक बादल",
                "icon": "cloud-sun",
                "weather_code": 2,
                "location": location_name,
                "updated_at": datetime.utcnow().strftime("%I:%M %p")
            },
            "forecast": [
                {"date": "2026-09-03", "day": "Today", "temp_max": 30.5, "temp_min": 21.0, "rain_chance": 15, "rainfall_mm": 0.0, "wind_max": 14.0, "condition": "Partly Cloudy", "condition_hindi": "आंशिक बादल", "icon": "cloud-sun"},
                {"date": "2026-09-04", "day": "Tomorrow", "temp_max": 31.0, "temp_min": 21.5, "rain_chance": 65, "rainfall_mm": 18.0, "wind_max": 18.0, "condition": "Moderate Rain", "condition_hindi": "मध्यम बारिश", "icon": "cloud-rain"},
                {"date": "2026-09-05", "day": "Sat", "temp_max": 28.0, "temp_min": 20.0, "rain_chance": 80, "rainfall_mm": 32.0, "wind_max": 24.0, "condition": "Heavy Rain", "condition_hindi": "भारी बारिश", "icon": "cloud-lightning"},
                {"date": "2026-09-06", "day": "Sun", "temp_max": 29.0, "temp_min": 20.5, "rain_chance": 40, "rainfall_mm": 5.0, "wind_max": 16.0, "condition": "Rain Showers", "condition_hindi": "बौछारें", "icon": "cloud-rain"},
                {"date": "2026-09-07", "day": "Mon", "temp_max": 32.0, "temp_min": 22.0, "rain_chance": 10, "rainfall_mm": 0.0, "wind_max": 12.0, "condition": "Clear Sky", "condition_hindi": "साफ मौसम", "icon": "sun"},
            ]
        }


def generate_crop_weather_alerts(weather_data: dict, user_profile: dict) -> list[dict]:
    """
    Alert & Recommendation Engine:
    Cross-references weather forecast with crop species, age, and soil.
    """
    crop = (user_profile.get("main_crop") or "Tomato").capitalize()
    crop_age = int(user_profile.get("crop_age_days") or 30)
    location = weather_data.get("location", "Your Farm")
    forecast = weather_data.get("forecast", [])

    alerts = []

    # 1. Heavy Rain in Next 48 Hours
    next_2_days = forecast[:2] if len(forecast) >= 2 else forecast
    heavy_rain_day = next((d for d in next_2_days if d.get("rainfall_mm", 0) >= 15.0 or d.get("rain_chance", 0) >= 65), None)

    if heavy_rain_day:
        rain_time = heavy_rain_day.get("day", "Tomorrow")
        precip = heavy_rain_day.get("rainfall_mm", 20.0)

        if crop == "Tomato":
            alerts.append({
                "id": f"alert_rain_{uuid.uuid4().hex[:10]}",
                "alert_type": "heavy_rain",
                "severity": "high",
                "title": f"🌧️ Heavy Rain Expected ({rain_time})",
                "weather_event": f"Forecast: {precip} mm precipitation expected ({rain_time})",
                "forecast_time": rain_time,
                "location": location,
                "description": f"Tomato field me heavy rainfall ki wajah se waterlogging aur fungal disease (Early/Late Blight) ka risk badh sakta hai.",
                "recommendation": "• Field drainage channels check karo aur excess water nikalne ka outlet saaf rakho.\n• Aaj unnecessary irrigation bilkul avoid karo.\n• Plants ke paas khada paani na theharne do.\n• Baarish ke baad leaves par concentric daag check karo aur preventative Mancozeb (2.5g/L) spray ready rakho."
            })
        elif crop == "Potato":
            alerts.append({
                "id": f"alert_rain_{uuid.uuid4().hex[:10]}",
                "alert_type": "heavy_rain",
                "severity": "high",
                "title": f"🌧️ Heavy Rain Expected ({rain_time})",
                "weather_event": f"Forecast: {precip} mm precipitation ({rain_time})",
                "forecast_time": rain_time,
                "location": location,
                "description": f"Aloo ki fasal me heavy rain se medh (ridges) erode ho sakti hain aur Late Blight fungus ka khatra tezi se badh sakta hai.",
                "recommendation": "• Medho ke beech furrows ki drainage clear karein.\n• Khet me paani theharne na dein taaki kando me sadan (Tuber Rot) na ho.\n• Baarish rukne ke baad Metalaxyl + Mancozeb (2.5g/L) ka protective chhidkaw karein."
            })
        elif crop in ["Rice", "Paddy"]:
            alerts.append({
                "id": f"alert_rain_{uuid.uuid4().hex[:10]}",
                "alert_type": "heavy_rain",
                "severity": "important",
                "title": f"🌧️ Rain Warning for Paddy ({rain_time})",
                "weather_event": f"Forecast: {precip} mm rain ({rain_time})",
                "forecast_time": rain_time,
                "location": location,
                "description": f"Dhan ke khet me paani ka level badh sakta hai. Zyada dubne se naye kallay (tillers) prabhavit ho sakte hain.",
                "recommendation": "• Khet ke medh par bunds ki unchayi 3-5 cm adjust karein taaki excess paani beh sake.\n• Baarish se pehle Urea top dressing na karein taaki khad wash na ho."
            })
        else:
            alerts.append({
                "id": f"alert_rain_{uuid.uuid4().hex[:10]}",
                "alert_type": "heavy_rain",
                "severity": "high",
                "title": f"🌧️ Heavy Rain Alert for {crop} ({rain_time})",
                "weather_event": f"Forecast: {precip} mm rain expected",
                "forecast_time": rain_time,
                "location": location,
                "description": f"{crop} crop may face waterlogging and heightened fungal risk under saturated soil conditions.",
                "recommendation": "• Check and clear field drainage channels immediately.\n• Avoid pre-rain irrigation or granular fertilizer application.\n• Monitor leaf undersides for fungal spots after the rainfall event."
            })

    # 2. High Temperature / Heat Stress
    hot_day = next((d for d in forecast[:4] if d.get("temp_max", 0) >= 36.0), None)
    if hot_day:
        hot_time = hot_day.get("day", "Upcoming days")
        t_max = hot_day.get("temp_max", 37.0)
        alerts.append({
            "id": f"alert_heat_{uuid.uuid4().hex[:10]}",
            "alert_type": "heat_stress",
            "severity": "important",
            "title": f"☀️ High Temperature & Heat Stress ({t_max}°C on {hot_time})",
            "weather_event": f"Max temperature reaching {t_max}°C ({hot_time})",
            "forecast_time": hot_time,
            "location": location,
            "description": f"Excessive heat may cause flower drop (blossom drop) and wilting in {crop} plants.",
            "recommendation": f"• Subah jaldi (6-9 AM) light drip irrigation dein taaki root zone me nami bani rahe.\n• Mulching karein taaki mitti me nami lock rahe.\n• Phool jhadna rokne ke liye Boron (1g/L) ka spray shaam ko karein."
        })

    # 3. Strong Wind
    windy_day = next((d for d in forecast[:3] if d.get("wind_max", 0) >= 30.0), None)
    if windy_day:
        w_time = windy_day.get("day", "Upcoming days")
        w_spd = windy_day.get("wind_max", 35.0)
        alerts.append({
            "id": f"alert_wind_{uuid.uuid4().hex[:10]}",
            "alert_type": "strong_wind",
            "severity": "advisory",
            "title": f"💨 Strong Wind Advisory ({w_spd} km/h on {w_time})",
            "weather_event": f"Wind speeds up to {w_spd} km/h forecast",
            "forecast_time": w_time,
            "location": location,
            "description": f"Tez hawaon se {crop} ke paudho me lodging (girna) aur branches tootne ka risk ho sakta hai.",
            "recommendation": "• Tamatar v mirch ke lambe paudho ko bamboo stakes (sahara) se baandh dein.\n• Shade nets aur polyhouse covers ko tight karein.\n• Tez hawa me koi bhi pesticide ya foliar spray na karein."
        })

    # 4. Default Normal Advisory
    if len(alerts) == 0:
        alerts.append({
            "id": f"alert_normal_{uuid.uuid4().hex[:10]}",
            "alert_type": "normal",
            "severity": "normal",
            "title": f"🟢 Favorable Weather for {crop}",
            "weather_event": "Moderate temperature & balanced conditions",
            "forecast_time": "Next 5 Days",
            "location": location,
            "description": f"Aapke area me mausam {crop} ki fasal ke liye anukool hai.",
            "recommendation": "• Regular irrigation schedule aur NPK foliar nutrition jari rakhein.\n• Hafte me ek baar patton par keedo ki visual jaanch karein."
        })

    return alerts
