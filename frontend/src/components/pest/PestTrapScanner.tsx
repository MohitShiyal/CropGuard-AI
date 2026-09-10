'use client'

import React, { useState, useRef } from 'react'
import {
  Bug,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Upload,
  Camera,
  RefreshCw,
  Sparkles,
  Layers,
  ArrowRight,
  Building2,
  PhoneCall,
  Activity,
} from 'lucide-react'
import { pestTrapApi, surveillanceApi } from '@/services/api'
import type { PestTrapScanResponse, KVKReferralTicket } from '@/types/prediction'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/context/LanguageContext'

interface PestTrapScannerProps {
  onNavigate?: (tab: any) => void
}

export function PestTrapScanner({ onNavigate }: PestTrapScannerProps) {
  const { currentLang } = useLanguage()
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const [trapType, setTrapType] = useState<'yellow_sticky' | 'pheromone_funnel'>('yellow_sticky')
  const [selectedCrop, setSelectedCrop] = useState<string>('Tomato')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [scanResult, setScanResult] = useState<PestTrapScanResponse | null>(null)
  const [kvkTicket, setKvkTicket] = useState<KVKReferralTicket | null>(null)
  const [isReferringKvk, setIsReferringKvk] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  // Quick Preset Samples with Marathi & Hindi Titles
  const PRESET_SAMPLES = [
    {
      id: 'preset_tomato_whitefly_high',
      title: currentLang === 'mr' ? '🚨 टोमॅटो पांढरी माशी (तीव्र प्रादुर्भाव)' : currentLang === 'hi' ? '🚨 टमाटर सफेद मक्खी (तीव्र प्रकोप)' : '🚨 Tomato Whitefly (High Infestation)',
      trapType: 'yellow_sticky' as const,
      crop: 'Tomato',
      desc: currentLang === 'mr' ? '१८ माश्या/कार्ड (ईटीएल मर्यादा १० ओलांडली)' : currentLang === 'hi' ? '18 मक्खियां/कार्ड (ईटीएल सीमा 10 पार)' : '18 Whiteflies/card (Exceeds ETL of 10)',
      count: 18,
      status: 'CRITICAL',
    },
    {
      id: 'preset_cotton_bollworm',
      title: currentLang === 'mr' ? '⚠️ कापूस गुलाबी बोंडअळी सापळा' : currentLang === 'hi' ? '⚠️ कपास गुलाबी सुंडी ट्रैप' : '⚠️ Cotton Pink Bollworm Lure',
      trapType: 'pheromone_funnel' as const,
      crop: 'Cotton',
      desc: currentLang === 'mr' ? '११ पतंग/सापळा/रात्र (ईटीएल मर्यादा ८ ओलांडली)' : currentLang === 'hi' ? '11 पतंगे/ट्रैप/रात (ईटीएल सीमा 8 पार)' : '11 Moths/trap/night (Exceeds ETL of 8)',
      count: 11,
      status: 'CRITICAL',
    },
    {
      id: 'preset_chilli_thrips_safe',
      title: currentLang === 'mr' ? '✅ मिरची फुलकिडे सापळा (सुरक्षित मर्यादा)' : currentLang === 'hi' ? '✅ मिर्च थ्रिप्स ट्रैप (सुरक्षित सीमा)' : '✅ Chilli Thrips Trap (Below ETL)',
      trapType: 'yellow_sticky' as const,
      crop: 'Chilli',
      desc: currentLang === 'mr' ? '४ किडी/कार्ड (ईटीएल १० च्या आत सुरक्षित)' : currentLang === 'hi' ? '4 कीट/कार्ड (ईटीएल 10 से कम, सुरक्षित)' : '4 Thrips/card (Safe below ETL 10)',
      count: 4,
      status: 'SAFE',
    },
  ]

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setImageFile(file)
      setImagePreview(URL.createObjectURL(file))
      setScanResult(null)
      setKvkTicket(null)
      setErrorMessage(null)
    }
  }

  const handlePresetSelect = (preset: (typeof PRESET_SAMPLES)[0]) => {
    setTrapType(preset.trapType)
    setSelectedCrop(preset.crop)
    setImageFile(null)
    setImagePreview(null)
    setKvkTicket(null)
    setErrorMessage(null)

    runAnalysis(preset.trapType, preset.crop)
  }

  const runAnalysis = async (type = trapType, crop = selectedCrop) => {
    setIsScanning(true)
    setErrorMessage(null)
    try {
      const result = await pestTrapApi.analyzeTrap(imageFile || undefined, {
        trap_type: type,
        crop: crop,
        user_lang: currentLang,
      })
      setScanResult(result)
    } catch (err: any) {
      console.error(err)
      setErrorMessage(err.message || 'Failed to analyze pest trap')
    } finally {
      setIsScanning(false)
    }
  }

  const handleReferToKVK = async () => {
    if (!scanResult) return
    setIsReferringKvk(true)
    try {
      const res = await surveillanceApi.referToKVK({
        scan_id: scanResult.id,
        crop: scanResult.crop,
        suspected_disease: `${scanResult.primary_pest_identified} (${scanResult.estimated_pest_count} count/trap)`,
        severity_pct: scanResult.trap_density_score,
        farmer_name: currentLang === 'mr' ? 'शेतकरी (महाराष्ट्र विभाग)' : currentLang === 'hi' ? 'किसान (महाराष्ट्र नोड)' : 'Farmer (Maharashtra Node)',
        taluka: 'Junnar',
        notes: `Pest trap optical scan identified ${scanResult.estimated_pest_count} pests exceeding ETL (${scanResult.etl_threshold}). Urgent agronomist IPM validation requested.`,
      })
      setKvkTicket(res.ticket)
    } catch (err: any) {
      console.error(err)
      setErrorMessage('Failed to connect to KVK Diagnostic Network')
    } finally {
      setIsReferringKvk(false)
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 animate-fade-in">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-border glass p-6 sm:p-8 glow-primary">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-amber-500/10 blur-[100px]" />
        </div>

        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-400">
                <Bug className="h-3.5 w-3.5" />
                {currentLang === 'mr'
                  ? 'महाराष्ट्र शासन MSInS २६१३१ • कीड प्रादुर्भाव नियंत्रण'
                  : currentLang === 'hi'
                  ? 'महाराष्ट्र सरकार MSInS 26131 • कीट प्रकोप नियंत्रण'
                  : 'MSInS Problem Statement 26131 · Pest Infestation Engine'}
              </span>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                {currentLang === 'mr' ? 'CIBRC आर्थिक नुकसान पातळी (ETL) प्रमाणित' : currentLang === 'hi' ? 'CIBRC आर्थिक क्षति स्तर (ETL) अनुरूप' : 'CIBRC Economic Threshold (ETL) Compliant'}
              </span>
            </div>

            <h1 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              {currentLang === 'mr'
                ? '🪤 कीड सापळा ऑप्टिकल काउण्टर आणि ईटीएल (ETL) प्रणाली'
                : currentLang === 'hi'
                ? '🪤 कीट ट्रैप ऑप्टिकल काउंटर एवं ईटीएल (ETL) प्रणाली'
                : '🪤 Pest Trap Optical Counter & ETL Engine'}
            </h1>
            <p className="mt-2 max-w-2xl text-xs sm:text-sm leading-relaxed text-muted-foreground">
              {currentLang === 'mr'
                ? 'पिवळे चिकट सापळे आणि फेरोमोन ल्युअर्सचे कॉम्प्युटर व्हिजनद्वारे स्वयंचलित कीड मोजणी. कीटकांची संख्या आर्थिक नुकसान पातळी (ETL) ओलांडल्यास त्वरित अचूक जैविक उपाययोजना सुचवते.'
                : currentLang === 'hi'
                ? 'पीले चिपचिपे ट्रैप और फेरोमोन ल्यूर का कंप्यूटर विज़न द्वारा स्वचालित कीट गणना। कीट संख्या आर्थिक क्षति स्तर (ETL) पार करने पर तुरंत लक्षित जैविक छिड़काव सलाह।'
                : 'Automated computer vision blob counting for Yellow Sticky Traps & Pheromone Funnel Lures. Determines whether insect populations cross the Economic Threshold Level (ETL).'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('surveillance')}
                className="inline-flex items-center gap-2 rounded-full border border-border glass px-4 py-2.5 text-xs font-semibold text-foreground transition-all hover:bg-secondary"
              >
                <Building2 className="h-4 w-4 text-primary" />
                {currentLang === 'mr' ? '🏛️ राज्य सर्व्हेक्षण केंद्र' : currentLang === 'hi' ? '🏛️ राज्य निगरानी केंद्र' : 'State Surveillance Hub'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Control Grid: Trap Configuration & Upload */}
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        {/* Left: Trap Setup & Presets */}
        <div className="space-y-6">
          {/* Trap Type Selector */}
          <div className="rounded-3xl border border-border glass p-6 space-y-4">
            <h3 className="font-display text-base font-bold text-foreground flex items-center gap-2">
              <Layers className="h-4 w-4 text-primary" />
              {currentLang === 'mr' ? '१. सापळ्याचा प्रकार निवडा' : currentLang === 'hi' ? '1. ट्रैप का प्रकार चुनें' : '1. Select Trap Hardware Type'}
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setTrapType('yellow_sticky')}
                className={cn(
                  'flex flex-col items-start p-4 rounded-2xl border text-left transition-all',
                  trapType === 'yellow_sticky'
                    ? 'border-amber-500 bg-amber-500/10 text-amber-300 ring-2 ring-amber-500/20'
                    : 'border-border bg-secondary/40 text-muted-foreground hover:bg-secondary'
                )}
              >
                <span className="text-xl mb-1">🟨</span>
                <span className="font-bold text-xs sm:text-sm text-foreground">
                  {currentLang === 'mr' ? 'पिवळा चिकट सापळा' : currentLang === 'hi' ? 'पीला चिपचिपा ट्रैप' : 'Yellow Sticky Trap'}
                </span>
                <span className="text-[11px] text-muted-foreground mt-0.5">
                  {currentLang === 'mr' ? 'पांढरी माशी, फुलकिडे, मावा, तुडतुडे' : currentLang === 'hi' ? 'सफेद मक्खी, थ्रिप्स, एफिड्स, जैसिड्स' : 'Whiteflies, Thrips, Aphids, Jassids'}
                </span>
                <span className="mt-2 text-[10px] font-semibold text-amber-400 bg-amber-500/20 px-2 py-0.5 rounded-full">
                  ETL: {currentLang === 'mr' ? '१० किडी/कार्ड' : currentLang === 'hi' ? '10 कीट/कार्ड' : '10 insects/card'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setTrapType('pheromone_funnel')}
                className={cn(
                  'flex flex-col items-start p-4 rounded-2xl border text-left transition-all',
                  trapType === 'pheromone_funnel'
                    ? 'border-indigo-500 bg-indigo-500/10 text-indigo-300 ring-2 ring-indigo-500/20'
                    : 'border-border bg-secondary/40 text-muted-foreground hover:bg-secondary'
                )}
              >
                <span className="text-xl mb-1">🪤</span>
                <span className="font-bold text-xs sm:text-sm text-foreground">
                  {currentLang === 'mr' ? 'कामगंध (फेरोमोन) सापळा' : currentLang === 'hi' ? 'फेरोमोन फनल ट्रैप' : 'Pheromone Funnel Lure'}
                </span>
                <span className="text-[11px] text-muted-foreground mt-0.5">
                  {currentLang === 'mr' ? 'गुलाबी बोंडअळी, टोमॅटो पिनवर्म, लष्करी अळी' : currentLang === 'hi' ? 'गुलाबी सुंडी, टुटा अब्सोल्युटा, फॉल आर्मीवर्म' : 'Pink Bollworm, Tuta Absoluta, Spodoptera'}
                </span>
                <span className="mt-2 text-[10px] font-semibold text-indigo-400 bg-indigo-500/20 px-2 py-0.5 rounded-full">
                  ETL: {currentLang === 'mr' ? '८ पतंग/रात्र' : currentLang === 'hi' ? '8 पतंगे/रात' : '8 moths/night'}
                </span>
              </button>
            </div>

            {/* Crop Selector */}
            <div className="pt-2">
              <label className="block text-xs font-semibold text-muted-foreground mb-2">
                {currentLang === 'mr' ? 'शेतातील मुख्य पीक' : currentLang === 'hi' ? 'खेत की मुख्य फसल' : 'Monitored Field Crop'}
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'Tomato', mr: 'टोमॅटो', hi: 'टमाटर', en: 'Tomato' },
                  { key: 'Chilli', mr: 'मिरची', hi: 'मिर्च', en: 'Chilli' },
                  { key: 'Cotton', mr: 'कापूस', hi: 'कपास', en: 'Cotton' },
                  { key: 'Soybean', mr: 'सोयाबीन', hi: 'सोयाबीन', en: 'Soybean' },
                  { key: 'Onion', mr: 'कांदा', hi: 'प्याज', en: 'Onion' },
                  { key: 'Sugarcane', mr: 'ऊस', hi: 'गन्ना', en: 'Sugarcane' },
                ].map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setSelectedCrop(c.key)}
                    className={cn(
                      'px-3 py-1.5 rounded-full text-xs font-semibold transition-all',
                      selectedCrop === c.key
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'bg-secondary text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {currentLang === 'mr' ? c.mr : currentLang === 'hi' ? c.hi : c.en}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Presets for Demo / Testing */}
          <div className="rounded-3xl border border-border glass p-6 space-y-3">
            <h3 className="font-display text-base font-bold text-foreground flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-400" />
              {currentLang === 'mr' ? 'त्वरित चाचणी नमुने (Presets)' : currentLang === 'hi' ? 'त्वरित परीक्षण नमूने (Presets)' : 'Quick Validation Presets'}
            </h3>
            <p className="text-xs text-muted-foreground">
              {currentLang === 'mr'
                ? 'कॅमेरा शिवाय कीड मोजणी आणि ईटीएल ट्रिगरची तात्काळ पडताळणी करा.'
                : currentLang === 'hi'
                ? 'कैमरे के बिना कीट गणना एवं ईटीएल ट्रिगर का तुरंत सत्यापन करें।'
                : 'Test the optical counting model and ETL triggers instantly without manual camera capture.'}
            </p>

            <div className="space-y-2 pt-1">
              {PRESET_SAMPLES.map((preset) => (
                <div
                  key={preset.id}
                  onClick={() => handlePresetSelect(preset)}
                  className="group flex cursor-pointer items-center justify-between p-3 rounded-2xl border border-border/80 bg-secondary/30 hover:bg-secondary/70 hover:border-primary/50 transition-all"
                >
                  <div>
                    <p className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">
                      {preset.title}
                    </p>
                    <p className="text-[11px] text-muted-foreground">{preset.desc}</p>
                  </div>
                  <span
                    className={cn(
                      'text-[10px] font-bold px-2 py-1 rounded-full uppercase',
                      preset.status === 'CRITICAL'
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    )}
                  >
                    {preset.status === 'CRITICAL' ? (currentLang === 'mr' ? '🚨 गंभीर' : currentLang === 'hi' ? '🚨 गंभीर' : 'CRITICAL') : (currentLang === 'mr' ? '✅ सुरक्षित' : currentLang === 'hi' ? '✅ सुरक्षित' : 'SAFE')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Upload & Live Analysis View */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-border glass p-6 space-y-4">
            <h3 className="font-display text-base font-bold text-foreground flex items-center gap-2">
              <Camera className="h-4 w-4 text-primary" />
              {currentLang === 'mr' ? '२. सापळ्याचा फोटो व ऑप्टिकल कीड मोजणी' : currentLang === 'hi' ? '2. ट्रैप फोटो एवं ऑप्टिकल कीट गणना' : '2. Trap Image Photo & Optical Blob Detection'}
            </h3>

            {/* Upload Area */}
            <div
              onClick={() => fileInputRef.current?.click()}
              className="group relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border/80 bg-secondary/20 p-8 text-center cursor-pointer hover:border-primary/60 hover:bg-secondary/40 transition-all"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />

              {imagePreview ? (
                <div className="relative w-full max-h-64 overflow-hidden rounded-xl">
                  <img
                    src={imagePreview}
                    alt="Trap Preview"
                    className="w-full h-full object-contain rounded-xl"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-xs font-bold text-white bg-black/60 px-3 py-1.5 rounded-full">
                      {currentLang === 'mr' ? 'फोटो बदलण्यासाठी क्लिक करा' : currentLang === 'hi' ? 'फोटो बदलने के लिए क्लिक करें' : 'Click to Change Trap Image'}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <Upload className="h-6 w-6" />
                  </div>
                  <p className="text-sm font-bold text-foreground">
                    {currentLang === 'mr' ? 'पिवळा चिकट कार्ड किंवा कामगंध सापळ्याचा फोटो अपलोड करा' : currentLang === 'hi' ? 'पीला चिपचिपा कार्ड या फेरोमोन ट्रैप का फोटो अपलोड करें' : 'Upload Yellow Sticky Card or Funnel Trap Photo'}
                  </p>
                  <p className="text-xs text-muted-foreground max-w-sm">
                    {currentLang === 'mr' ? 'स्पष्ट जवळचा फोटो घ्या. कॉम्प्युटर व्हिजन अल्गोरिदम पिवळ्या पार्श्वभूमीवरील किडींचे अचूक क्लस्टर्स मोजेल.' : currentLang === 'hi' ? 'स्पष्ट निकट फोटो लें। कंप्यूटर विज़न पीले बैकग्राउंड पर कीटों के क्लस्टर की सटीक गणना करेगा।' : 'High contrast close-up recommended. The optical engine will isolate dark insect blobs against the yellow/white trap surface.'}
                  </p>
                </div>
              )}
            </div>

            {/* Run Analysis Button */}
            <button
              type="button"
              disabled={isScanning}
              onClick={() => runAnalysis()}
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md hover:opacity-90 active:scale-98 transition-all disabled:opacity-50"
            >
              {isScanning ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  {currentLang === 'mr' ? 'ऑप्टिकल कीड मोजणी सुरू आहे...' : currentLang === 'hi' ? 'ऑप्टिकल कीट गणना जारी है...' : 'Running Optical Blob & Density Counter...'}
                </>
              ) : (
                <>
                  <Activity className="h-4 w-4" />
                  {currentLang === 'mr' ? '🔍 कीड घनता व ईटीएल (ETL) तपासणी करा' : currentLang === 'hi' ? '🔍 कीट घनत्व एवं ईटीएल (ETL) जांच करें' : 'Analyze Trap Density & ETL Status'}
                </>
              )}
            </button>

            {errorMessage && (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
                {errorMessage}
              </div>
            )}
          </div>

          {/* Results Display */}
          {scanResult && (
            <div className="rounded-3xl border border-border glass p-6 space-y-6 animate-scale-in">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/40 pb-4">
                <div>
                  <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                    {currentLang === 'mr' ? 'सापळा तपासणी अहवाल' : currentLang === 'hi' ? 'ट्रैप जांच रिपोर्ट' : 'Optical Trap Assessment'} #{scanResult.id}
                  </span>
                  <h3 className="font-display text-xl font-extrabold text-foreground">
                    {scanResult.primary_pest_identified}
                  </h3>
                </div>

                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold shadow-sm',
                    scanResult.exceeded_etl
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  )}
                >
                  {scanResult.exceeded_etl ? (
                    <>
                      <AlertTriangle className="h-4 w-4" />
                      {currentLang === 'mr' ? '🚨 ईटीएल मर्यादा ओलांडली (गंभीर)' : currentLang === 'hi' ? '🚨 ईटीएल सीमा पार (गंभीर)' : scanResult.severity}
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      {currentLang === 'mr' ? '✅ सुरक्षित मर्यादा (ETL च्या आत)' : currentLang === 'hi' ? '✅ सुरक्षित सीमा (ETL के नीचे)' : scanResult.severity}
                    </>
                  )}
                </span>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="rounded-2xl border border-border bg-secondary/40 p-3 text-center">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">
                    {currentLang === 'mr' ? 'एकूण कीटक संख्या' : currentLang === 'hi' ? 'कुल कीट संख्या' : 'Estimated Blob Count'}
                  </span>
                  <p className="mt-1 text-2xl font-black text-foreground">
                    {scanResult.estimated_pest_count} <span className="text-xs font-normal text-muted-foreground">{currentLang === 'mr' ? 'किडी' : currentLang === 'hi' ? 'कीट' : 'pests'}</span>
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-secondary/40 p-3 text-center">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">
                    {currentLang === 'mr' ? 'CIBRC ईटीएल मर्यादा' : currentLang === 'hi' ? 'CIBRC ईटीएल सीमा' : 'CIBRC ETL Threshold'}
                  </span>
                  <p className="mt-1 text-2xl font-black text-amber-400">
                    {scanResult.etl_threshold} <span className="text-xs font-normal text-muted-foreground">/ {currentLang === 'mr' ? 'सापळा' : currentLang === 'hi' ? 'ट्रैप' : 'trap'}</span>
                  </p>
                </div>

                <div className="col-span-2 sm:col-span-1 rounded-2xl border border-border bg-secondary/40 p-3 text-center">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">
                    {currentLang === 'mr' ? 'कीड ताण निर्देशांक' : currentLang === 'hi' ? 'कीट तनाव सूचकांक' : 'Trap Stress Index'}
                  </span>
                  <p className="mt-1 text-2xl font-black text-primary">
                    {scanResult.trap_density_score}%
                  </p>
                </div>
              </div>

              {/* IPM Prescription Box */}
              <div className="rounded-2xl border border-primary/30 bg-primary/10 p-4 space-y-2">
                <h4 className="text-xs font-bold text-primary flex items-center gap-1.5 uppercase tracking-wide">
                  <ShieldCheck className="h-4 w-4" />
                  {currentLang === 'mr' ? 'सीआयबीआरसी आणि आयसीएआर (ICAR) एकात्मिक कीड व्यवस्थापन (IPM) सल्ला' : currentLang === 'hi' ? 'सीआईबीआरसी एवं आईसीएआर (ICAR) एकीकृत कीट प्रबंधन (IPM) सलाह' : 'CIBRC & ICAR Integrated Pest Management (IPM) Prescription'}
                </h4>
                <p className="text-xs leading-relaxed text-foreground/90 font-medium">
                  {scanResult.ipm_prescription}
                </p>
              </div>

              {/* Action Buttons: KVK Referral */}
              {scanResult.exceeded_etl && !kvkTicket && (
                <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-amber-400" />
                    <div>
                      <p className="text-xs font-bold text-foreground">
                        {currentLang === 'mr' ? 'गंभीर प्रादुर्भाव: कृषी विज्ञान केंद्राकडे (KVK) डिजिटल तिकीट पाठवा' : currentLang === 'hi' ? 'गंभीर प्रकोप: कृषि विज्ञान केंद्र (KVK) को डिजिटल टिकट भेजें' : 'Critical Outbreak: Route Dossier to Maharashtra KVK'}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {currentLang === 'mr' ? 'केव्हीके नारायणगाव / बारामती तज्ज्ञांशी थेट निदान व संपर्कासाठी जोडा.' : currentLang === 'hi' ? 'केवीके नारायणगांव / बारामती विशेषज्ञों से सीधा संपर्क व मार्गदर्शन प्राप्त करें।' : 'Connects with KVK Narayangaon / Baramati agronomists for official diagnostic review.'}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={isReferringKvk}
                    onClick={handleReferToKVK}
                    className="whitespace-nowrap rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-black hover:bg-amber-400 transition-colors shadow-sm disabled:opacity-50"
                  >
                    {isReferringKvk ? (currentLang === 'mr' ? 'तिकीट पाठवत आहे...' : 'Dispatching...') : (currentLang === 'mr' ? 'KVK तिकीट पाठवा' : currentLang === 'hi' ? 'KVK टिकट भेजें' : 'Dispatch KVK Ticket')}
                  </button>
                </div>
              )}

              {/* Dispatched KVK Ticket Card */}
              {kvkTicket && (
                <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 space-y-3 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" />
                      {currentLang === 'mr' ? 'KVK रेफरल तिकीट यशस्वीपणे नोंदवले:' : currentLang === 'hi' ? 'KVK रेफरल टिकट सफलतापूर्वक दर्ज:' : 'KVK Referral Ticket Dispatched:'} {kvkTicket.ticket_id}
                    </span>
                    <span className="text-[11px] text-emerald-300 font-semibold">
                      {kvkTicket.status}
                    </span>
                  </div>

                  <div className="rounded-xl bg-black/30 p-3 space-y-1 text-xs">
                    <p className="font-bold text-foreground">
                      {currentLang === 'mr' ? 'नियुक्त केंद्र:' : currentLang === 'hi' ? 'आवंटित केंद्र:' : 'Assigned Center:'} {kvkTicket.assigned_kvk.name}
                    </p>
                    <p className="text-muted-foreground">
                      {currentLang === 'mr' ? 'विशेषज्ञता:' : currentLang === 'hi' ? 'विशेषज्ञता:' : 'Specialization:'} {kvkTicket.assigned_kvk.specialization}
                    </p>
                    <p className="text-muted-foreground flex items-center gap-2 pt-1">
                      <PhoneCall className="h-3 w-3 text-emerald-400" />
                      {currentLang === 'mr' ? 'तातडीचा संपर्क:' : currentLang === 'hi' ? 'आपातकालीन संपर्क:' : 'Emergency Desk:'} {kvkTicket.assigned_kvk.expert_contact} · {kvkTicket.assigned_kvk.email}
                    </p>
                  </div>

                  {/* 7-Day Follow-Up Schedule */}
                  <div className="space-y-1.5 pt-2">
                    <span className="text-[11px] font-bold text-muted-foreground uppercase">
                      {currentLang === 'mr' ? '७-दिवसीय निदान व पीक सुधारणा वेळापत्रक' : currentLang === 'hi' ? '7-दिवसीय निदान एवं फसल सुधार कार्ययोजना' : '7-Day Diagnostic & Recovery Roadmap'}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {kvkTicket.follow_up_schedule.map((step, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-border/60 bg-secondary/30 p-2.5 text-xs flex items-center justify-between"
                        >
                          <div>
                            <span className="font-bold text-primary">{step.day}: </span>
                            <span className="text-foreground">{step.title}</span>
                          </div>
                          <span
                            className={cn(
                              'text-[9px] font-extrabold px-1.5 py-0.5 rounded',
                              step.status === 'COMPLETED'
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : step.status === 'IN_PROGRESS'
                                ? 'bg-amber-500/20 text-amber-400'
                                : 'bg-slate-700/50 text-slate-400'
                            )}
                          >
                            {step.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
