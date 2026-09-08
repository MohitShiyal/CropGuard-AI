# 🌾 CropGuard AI — Intelligent Crop Disease Detection & Agronomic Management System

[![Smart India Hackathon 2026](https://img.shields.io/badge/SIH-2026%20Grand%20Finale-brightgreen.svg)](https://sih.gov.in/)
[![Edge AI](https://img.shields.io/badge/Edge--AI-INT8%20ONNX%20%2F%20TFLite-orange.svg)](https://onnxruntime.ai/)
[![ICAR & CIBRC Compliant](https://img.shields.io/badge/Agronomy-ICAR%20IPM%20%26%20CIBRC-blue.svg)](https://cibrc.nic.in/)
[![Bhashini Voice](https://img.shields.io/badge/Voice-Bhashini%20Indic%20Speech-purple.svg)](https://bhashini.gov.in/)
[![PyTorch](https://img.shields.io/badge/Deep%20Learning-PyTorch%20ResNet--18-EE4C2C.svg?logo=pytorch)](https://pytorch.org/)
[![OpenCV](https://img.shields.io/badge/Computer%20Vision-OpenCV%20CLAHE-5C3EE8.svg?logo=opencv)](https://opencv.org/)
[![React 19](https://img.shields.io/badge/Frontend-React%2019%20%2B%20TypeScript-61DAFB.svg?logo=react)](https://react.dev/)

> **An offline-first, Edge-AI agricultural diagnostic platform engineered for the harsh realities of Indian rural farms — featuring pixel-precise lesion severity scoring (%), ICAR IPM hierarchy governance, CIBRC Pre-Harvest Interval (PHI) lockouts, native Bhashini voice multimodality, and automated Krishi Vigyan Kendra (KVK) triage.**

---

## 📖 SIH 2026 Pitch & Jury Resources
- 📄 **[SIH Jury Defense & Presentation Guide](SIH_JURY_DEFENSE_GUIDE.md)**: Includes the **3-Speaker 6-Slide Presentation Script**, **8-Parameter Competitor Matrix vs Plantix & Kisan Suvidha**, **3 Brutal Jury Q&A Defenses**, and **Smallholder ROI Economics (₹4,200/Acre Saved)**.
- ⚡ **[Edge-AI Quantization Pipeline](ai/export_to_edge_tflite_onnx.py)**: Standalone INT8 Post-Training Quantization script reducing model memory to **<11.2MB** with **<80ms CPU latency**.

---

## 📌 Problem Statement SIH26131: Ground Challenges in Indian Agriculture

1. **Zero-Connectivity Rural Dark Zones**: Indian farm boundaries often experience 0-bar cellular networks. Cloud-only API systems fail completely.
2. **Binary Guesswork vs Severity**: Standard apps merely output a label (*e.g., "Early Blight (92%)"*). Without calculating the **affected leaf area percentage**, farmers over-spray expensive toxic chemicals.
3. **Regulatory & Chemical Liability**: Blindly recommending restricted agro-chemicals without verifying **Central Insecticides Board & Registration Committee (CIBRC)** approvals or **Pre-Harvest Intervals (PHI)** causes environmental toxicity and crop rejection.
4. **Illiterate Smallholder Exclusion**: Over 60% of rural farmers cannot type text prompts into traditional chatbots.

---

## ✨ Core Innovations & Agronomic Moats

```
                     CROPGUARD AI ARCHITECTURE PIPELINE
                     
 [ Low-Spec Phone ] ──> [ OpenCV CLAHE ] ──> [ INT8 Edge Neural Vision ]
   (Harsh Sunlight)      (Contrast Norm.)       (<11MB • <80ms On-Device)
                                                       │
                                                       ▼
                                            [ Dual-Analysis Severity ]
                                              (Mild / Moderate / Severe %)
                                                       │
       ┌───────────────────────────────────────────────┴───────────────────────────────────────────────┐
       ▼                                               ▼                                               ▼
[ ICAR IPM Tier 1 ]                            [ ICAR IPM Tier 2 ]                             [ ICAR IPM Tier 3 ]
Mild Severity (<15%)                         Moderate Severity (15-25%)                       Severe Infestation (>25%)
Zero-Cost Cultural Pruning                    Biologicals (Trichoderma/Neem)                  CIBRC-Reg. Targeted Sprays
Root-Zone Drip Irrigation                     Eco-friendly balance                            Enforced 15-Day PHI Lockout
                                                                                                       │
                                                                                               (If Severity > 40%)
                                                                                                       ▼
                                                                                              [ Automated KVK SOS ]
                                                                                              Triage to ICAR Scientist
```

### 1. ⚡ 100% Offline Edge-AI Inference (Zero-Data Architecture)
- Quantized to **INT8 ONNX and TFLite** format (<11.2 MB memory footprint).
- Executes locally on sub-₹8,000 Android phones (MediaTek Helio P22 / 2GB RAM) in **under 80 milliseconds**.
- Works in complete **Airplane Mode** — 0 network requests required during scanning.

### 2. 🔬 Dual-Analysis Severity Quantification (%)
- Calculates exact mathematical foliar damage:
  $$\text{Severity \%} = \left(\frac{\text{Lesion Pixel Area}}{\text{Total Usable Leaf Area}}\right) \times 100$$
- Eliminates subjective human guesswork and prevents unnecessary chemical application.

### 3. 🛡️ ICAR Integrated Pest Management (IPM) & CIBRC Compliance
- **Tier 1 (Mild <15%)**: Chemical suggestions are **locked out**, mandating cultural canopy pruning and root watering.
- **Tier 2 (Moderate 15–25%)**: Biological controls (*Trichoderma viride*, 0.5% Cold-Pressed Neem Oil).
- **Tier 3 (Severe >25%)**: CIBRC-registered active molecules with strict **Pre-Harvest Interval (PHI)** lockout windows.

### 4. 🎙️ Vernacular Speech-to-Speech Engine (Bhashini)
- Integrated voice assistant allowing farmers to speak and listen in **Hindi (`hi-IN`)**, **Marathi (`mr-IN`)**, and **English (`en-IN`)**.

### 5. 🚨 Automated Krishi Vigyan Kendra (KVK) Expert Triage
- For severe anomalies ($>40\%$ leaf damage) or low model confidence ($<75\%$), the app auto-packages GPS coordinates, compressed leaf imagery, and microclimate logs into an encrypted triage packet sent to the district KVK agricultural station.

### 6. 🌦️ 7-Day Pre-Symptomatic Weather Risk Fusion
- Integrates Open-Meteo hyper-local relative humidity and temperature data to forecast fungal spore germination before visual symptoms spread.

---

## 📊 Landscape Benchmark Matrix

| Parameter | **CropGuard AI** | Plantix | Kisan Suvidha | Google Lens / LLMs |
| :--- | :--- | :--- | :--- | :--- |
| **100% Offline Edge Inference** | ✅ **YES (0-Data)** | ❌ NO (Cloud only) | ❌ NO (Online only) | ❌ NO (Heavy cloud tokens) |
| **Lesion Severity Quantification** | ✅ **YES (Pixel %)** | ❌ NO (Binary label) | ❌ NO (Static text) | ⚠️ Qualitative guess only |
| **ICAR IPM & CIBRC Guardrails** | ✅ **YES (PHI Lockout)** | ⚠️ Chemical-biased | ⚠️ Static PDF text | ❌ High hallucination risk |
| **Vernacular Voice-First (Bhashini)**| ✅ **YES (Speech-in/out)**| ⚠️ Text only | ❌ Clunky web forms | ⚠️ Standard dialects only |
| **Latency on sub-₹8k Phones** | ✅ **<80ms (Local CPU)** | ❌ 3s – 10s | ❌ 4s – 15s | ❌ 2s – 6s |
| **KVK Scientist SOS Escalation** | ✅ **YES (>40% Severity)**| ❌ NO | ⚠️ Call center only | ❌ NO |

---

## 🚀 Quick Start Guide

### Frontend Setup
```bash
cd frontend
npm install
npm run dev      # Local Vite server at http://localhost:5173
```

### Backend & Edge Setup
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

### Edge Quantization Demo
```bash
python ai/export_to_edge_tflite_onnx.py
```

---

## 👥 Team Elite — SIH 2026
* **Problem Statement:** SIH26131 — Early Detection Of Crop Diseases And Pests
* **Theme:** Agriculture, FoodTech & Rural Development
* **Category:** Software
