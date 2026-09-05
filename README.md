# 🌾 CropGuard AI — AI-Powered Crop Disease Detection, Severity Assessment & Weather Intelligence

[![Smart India Hackathon 2026](https://img.shields.io/badge/SIH-2026-brightgreen.svg)](https://sih.gov.in/)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688.svg?logo=fastapi)](https://fastapi.tiangolo.com/)
[![PyTorch](https://img.shields.io/badge/Deep%20Learning-PyTorch%20ResNet--18-EE4C2C.svg?logo=pytorch)](https://pytorch.org/)
[![OpenCV](https://img.shields.io/badge/Computer%20Vision-OpenCV%20CLAHE-5C3EE8.svg?logo=opencv)](https://opencv.org/)
[![React 19](https://img.shields.io/badge/Frontend-React%2019%20%2B%20TypeScript-61DAFB.svg?logo=react)](https://react.dev/)
[![SQLite](https://img.shields.io/badge/Database-SQLite%20%2B%20SQLAlchemy-003B57.svg?logo=sqlite)](https://sqlite.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> **Empowering farmers with instant deep-vision disease diagnostics, pixel-level foliar damage quantification, proactive 7-day crop weather alerts, and a 24/7 Hinglish AI Krishi Assistant.**

---

## 📌 Executive Summary & Problem Statement

* **The Ground Crisis**: Preventable foliar diseases and unpredictable weather cause **20% to 40% of crop yield losses** annually in India.
* **The Agronomic Delay**: The ratio of agricultural extension officers to operational landholdings is **1:1162**, making timely expert farm visits inaccessible for remote smallholder farmers.
* **Chemical Overuse**: Farmers spray toxic, expensive chemical fungicides without knowing the disease stage or severity.
* **The Vernacular Barrier**: Existing tools use complex English scientific jargon, whereas Indian farmers communicate in **Hindi, Marathi, or Romanized Hinglish** (*e.g., "mere tamatar ke patte peele ho rahe hain"*).

**CropGuard AI** solves this by converting any smartphone into an intelligent, offline-capable digital plant clinic and meteorological advisor.

---

## ✨ Key Features & Technical Innovations

### 1. 🌿 Deep Learning Leaf Scanner (PyTorch ResNet-18)
* **Sub-200ms Disease Classification**: Fine-tuned ResNet-18 convolutional network for **Tomato**, **Potato**, and **Rice/Paddy** pathologies with $>94\%$ confidence.
* Recognizes Early Blight, Late Blight, Bacterial Spot, Leaf Mold, Rice Blast, Mosaic Viruses, Yellow Leaf Curl, and Healthy Foliage.

### 2. 🔬 Computer Vision Severity Engine (OpenCV CLAHE)
* **Pixel-Level Foliar Lesion Masking**: Unlike standard apps that only output a text label, CropGuard measures **how severe** the infection is:
  * **Healthy Canopy %** (Active photosynthetic green tissue)
  * **Chlorosis %** (Early-stage yellowing & nutrient deficiency)
  * **Necrosis %** (Dead tissue & fungal lesions)
* Normalizes harsh outdoor sunlight and shadows using **Contrast Limited Adaptive Histogram Equalization (CLAHE)**.

### 3. 📋 3-Tier Vernacular Prescriptions
* **Tier 1 (Immediate Chemical Action)**: Precision fungicide dosage calibrated to infection severity.
* **Tier 2 (Organic Bio-Control)**: Eco-friendly alternatives (*Trichoderma viride, Cold-Pressed Neem Oil, Fermented Buttermilk*).
* **Tier 3 (Prevention & Recovery)**: Irrigation hygiene, crop rotation, and foliar nutrition in **English**, **हिन्दी**, and **मराठी**.

### 4. 🤖 Multi-Lingual AI Krishi Assistant (Hinglish + Hindi + English)
* Understands natural **Hinglish (Roman Hindi)** (*e.g., "tamatar me konsa khad dalein", "alu ke patte sookh rahe hain"*).
* Direct **Leaf Photo Attachment** inside chat for conversational visual diagnosis.
* Structured 8-point agronomic recommendations (Problem, Cause, Symptoms, Treatment, Watering, Fertilizer, Prevention, Recovery).

### 5. 🌦️ Weather Prediction & Crop Protection Alert Engine
* **Hyper-Local 7-Day Forecast**: Powered by Open-Meteo with GPS auto-detection or manual selection for Indian agricultural districts.
* **Proactive Alert Matrix**:
  * 🔴 **Heavy Rain Warning**: Alerts farmers to clear drainage furrows and halt pre-rain fertilizer spraying.
  * 🟠 **Heat Stress Advisory**: Recommends early morning drip watering (6–9 AM), mulching, and Boron sprays.
  * 🟡 **Strong Wind Advisory**: Guidance on bamboo staking to prevent plant lodging.
* **Weather-Aware AI Chat**: Directly answers queries like *"kal barish hogi kya?"* or *"kal field me fertilizer dalu kya?"*.

### 6. 🔐 Dedicated Authentication & Private Cloud History
* Bcrypt password encryption + stateless JWT bearer token authentication with route guards.
* SQLite persistent cloud database with IDOR security isolating each farmer's private scans, alerts, and chats.

---

## 🏗️ System Architecture

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                   CLIENT LAYER (React 19 + TypeScript)                 │
│   Auth (/login, /signup)  │  Dashboard Hub  │  Scanner View  │  Chat View  │  History  │
└───────────────────────────────────────────┬────────────────────────────────────────────┘
                                            │ HTTP REST / JSON / JWT
┌───────────────────────────────────────────▼────────────────────────────────────────────┐
│                                   FASTAPI BACKEND SERVICE                              │
│                                                                                        │
│   ┌───────────────────────┐   ┌───────────────────────────┐   ┌────────────────────┐   │
│   │   Auth & Route Guard  │   │  Vision & Inference       │   │  Weather Engine    │   │
│   │   • Bcrypt Hashing    │   │  • ResNet-18 PyTorch      │   │  • Open-Meteo API  │   │
│   │   • JWT Auth Bearer   │   │  • OpenCV CLAHE Severity  │   │  • Crop Alerts     │   │
│   └───────────────────────┘   └───────────────────────────┘   └────────────────────┘   │
│   ┌────────────────────────────────────────────────────────────────────────────────┐   │
│   │                     Multi-Lingual Krishi Assistant Engine                      │   │
│   │          (Hinglish / Hindi / English Context-Aware Agronomic Assistant)         │   │
│   └────────────────────────────────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────┬────────────────────────────────────────────┘
                                            │
┌───────────────────────────────────────────▼────────────────────────────────────────────┐
│                             DATABASE LAYER (SQLite + SQLAlchemy)                       │
│    `users`  │  `scan_records`  │  `weather_alerts`  │  `conversations`  │  `chat_messages` │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS, Lucide Icons |
| **Backend** | FastAPI (Python 3.13), Uvicorn, Pydantic |
| **Machine Learning** | PyTorch, TorchVision (ResNet-18 Transfer Learning) |
| **Computer Vision** | OpenCV (cv2), NumPy, PIL (Pillow) |
| **Database & ORM** | SQLite, SQLAlchemy 2.0 |
| **Security** | Bcrypt, PyJWT, Python-Multipart |
| **Weather API** | Open-Meteo Meteorological REST API |

---

## 🚀 Quick Start Guide (How to Run Locally)

### Prerequisites
* **Python 3.10+** (Tested on Python 3.13)
* **Node.js 18+** & **npm**

---

### Step 1: Start the Backend

1. Navigate to the project root:
   ```bash
   cd CropGuard-AI-shared
   ```
2. Install Python dependencies:
   ```bash
   pip install -r backend/requirements.txt
   ```
3. Start the FastAPI server:
   ```bash
   python -m uvicorn backend.main:app --reload --port 8000
   ```
   * Backend API: `http://localhost:8000`
   * Interactive Swagger Docs: `http://localhost:8000/docs`

---

### Step 2: Start the Frontend

1. Open a second terminal window:
   ```bash
   cd CropGuard-AI-shared/frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   * Web Application: `http://localhost:5173`

---

## 📊 Competitive Benchmarking

| Feature / Dimension | Traditional Extension (KVKs) | Cloud-Only Apps *(Plantix, etc.)* | 🌟 **CropGuard AI** |
| :--- | :---: | :---: | :---: |
| **Inference Latency** | 2–5 Days | 3.5 – 6.0 Seconds | **$<200\text{ ms}$ (High-Throughput)** |
| **Severity Estimation** | Subjective Eyeball | ❌ None (Label Only) | **✅ OpenCV CLAHE (% Necrosis/Chlorosis)** |
| **Hinglish Conversational AI** | ❌ None | ❌ Rigid English Dropdowns | **✅ True Roman Hindi NLP Chatbot** |
| **In-Chat Image Diagnostics** | ❌ No | ❌ No | **✅ Direct Leaf Diagnosis Inside Chat** |
| **Predictive Weather Crop Alerts** | ⚠️ Broadcast TV/Radio | ⚠️ Generic Weather Only | **✅ Crop-Specific Actionable Pre-Event Plans** |
| **Prescription Granularity** | ⚠️ Chemical Focus | ⚠️ Prescriptions Only | **✅ 3-Tier (Chemical + Bio-Organic + Prevention)** |
| **Vernacular Languages** | ⚠️ Local Only | ⚠️ Partial Translation | **✅ English, हिन्दी & मराठी Translations** |
| **Data Privacy & Route Security** | ❌ None | ⚠️ Basic | **✅ Bcrypt + JWT + IDOR Isolation** |

---

## 📄 License
This project is developed for the **Smart India Hackathon (SIH)** and is licensed under the [MIT License](LICENSE).
