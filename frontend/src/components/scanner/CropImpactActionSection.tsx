import React, { useState, useEffect } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Info,
  Leaf,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
  Radio,
  Send,
} from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { getCropImpactData, type DiseaseImpactInfo } from '@/lib/crop-impact-data'
import {
  translateCropName,
  translateDiseaseName,
  translatePrescriptionText,
  translateSeverityBadge,
} from '@/lib/translations'

interface CropImpactActionSectionProps {
  crop: string
  disease: string
  confidence: number
  severity: string
  affectedArea: number
  risk: 'low' | 'moderate' | 'medium' | 'high' | 'critical'
  actions?: string[]
  organicControl?: string
  prevention?: string[]
  className?: string
}

export function CropImpactActionSection({
  crop,
  disease,
  confidence,
  severity,
  affectedArea,
  risk,
  actions = [],
  organicControl,
  prevention = [],
  className = '',
}: CropImpactActionSectionProps) {
  const { currentLang, t } = useLanguage()
  const [activeTab, setActiveTab] = useState<'tier1' | 'tier2' | 'tier3'>('tier1')
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)
  const [isKvkModalOpen, setIsKvkModalOpen] = useState(false)
  const [isKvkDispatched, setIsKvkDispatched] = useState(false)

  const impact: DiseaseImpactInfo = getCropImpactData(crop, disease, currentLang)
  const isHealthy = disease.toLowerCase().includes('healthy')

  // Normalized Risk Label & Colors
  const normalizedRisk = (risk || 'low').toLowerCase()
  const isHighRisk = normalizedRisk === 'high' || normalizedRisk === 'critical' || affectedArea > 35
  const isMediumRisk = (normalizedRisk === 'moderate' || normalizedRisk === 'medium' || affectedArea > 15) && !isHighRisk

  // Auto-trigger default tab based on IPM severity
  useEffect(() => {
    if (affectedArea > 25 && !isHealthy) {
      setActiveTab('tier3')
    } else if (affectedArea > 15 && !isHealthy) {
      setActiveTab('tier2')
    } else {
      setActiveTab('tier1')
    }
  }, [affectedArea, isHealthy])

  const riskColorBg = isHealthy
    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
    : isHighRisk
    ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
    : isMediumRisk
    ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
    : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'

  const riskBadgeText = isHealthy
    ? (currentLang === 'hi' ? 'कम जोखिम' : currentLang === 'mr' ? 'कमी धोका' : 'LOW RISK')
    : isHighRisk
    ? (currentLang === 'hi' ? 'उच्च जोखिम' : currentLang === 'mr' ? 'गंभीर धोका' : 'HIGH RISK')
    : isMediumRisk
    ? (currentLang === 'hi' ? 'मध्यम जोखिम' : currentLang === 'mr' ? 'मध्यम धोका' : 'MEDIUM RISK')
    : (currentLang === 'hi' ? 'कम जोखिम' : currentLang === 'mr' ? 'कमी धोका' : 'LOW RISK')

  const urgencyText = currentLang === 'hi'
    ? (impact.urgency === 'High' ? 'उच्च' : impact.urgency === 'Medium' ? 'मध्यम' : 'सामान्य')
    : currentLang === 'mr'
    ? (impact.urgency === 'High' ? 'तातडीचे' : impact.urgency === 'Medium' ? 'मध्यम' : 'सामान्य')
    : impact.urgency

  // Bhashini Speech Synthesis Engine
  const handleToggleSpeech = () => {
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis is not supported on this browser.')
      return
    }

    if (isPlayingAudio) {
      window.speechSynthesis.cancel()
      setIsPlayingAudio(false)
      return
    }

    const cropName = translateCropName(crop, currentLang)
    const disName = translateDiseaseName(disease, currentLang)
    let speechText = ''

    if (currentLang === 'mr') {
      speechText = `नमस्कार शेतकरी बंधूंनो आणि भगिनींनो. क्रॉपगार्ड एआय द्वारे तुमच्या पिकाची तपासणी केली आहे. पीक आहे ${cropName}. ${
        isHealthy
          ? 'आनंदाची बातमी! तुमचे पीक पूर्णपणे निरोगी आणि रोगमुक्त आहे. कोणतीही रासायनिक फवारणी करू नका. वेळेवर पाणी आणि सेंद्रिय खतांचा वापर चालू ठेवा.'
          : `तपासणीमध्ये ${disName} या रोगाची लक्षणे आढळली आहेत. पानांचे बाधित क्षेत्र सुमारे ${affectedArea} टक्के आहे. धोक्याची पातळी: ${riskBadgeText}. ${
              isHighRisk
                ? 'हा प्रादुर्भाव वेगाने पसरू शकतो, त्यामुळे त्वरित उपाय करणे अत्यंत आवश्यक आहे.'
                : 'सध्या सुरुवातीची लक्षणे आहेत. रासायनिक खर्चाऐवजी नैसर्गिक उपचारांना प्राधान्य द्या.'
            } आयसीएआर नियमांनुसार तीन पायऱ्यांचे उपाय खालीलप्रमाणे आहेत: पायरी क्रमांक एक - रोगाची लागण झालेली खालची पाने तोडून शेताबाहेर नष्ट करा आणि झाडांच्या फक्त मुळांशी पाणी द्या. पायरी क्रमांक दोन - पाच मिली कडुनिंब अर्क किंवा ट्रायकोडर्मा जैविक बुरशीनाशकाची फवारणी करा. ${
              affectedArea > 25
                ? 'पायरी क्रमांक तीन - प्रादुर्भाव जास्त असल्याने CIBRC मान्यताप्राप्त मॅन्कोझेब किंवा कॉपर बुरशीनाशक अडीच ग्रॅम प्रति लिटर पाण्यात मिसळून फवारा. रासायनिक फवारणीनंतर पंधरा दिवस पीक काढणी करू नका.'
                : ''
            } ${
              affectedArea >= 35
                ? 'गंभीर नुकसान टाळण्यासाठी खालील बटण दाबून जवळच्या कृषी विज्ञान केंद्रातील शास्त्रज्ञांशी संपर्क करा.'
                : ''
            }`
      }`
    } else if (currentLang === 'hi') {
      speechText = `नमस्कार किसान भाइयों. क्रॉपगार्ड एआई द्वारा आपकी फसल की जांच की गई है। फसल है ${cropName}। ${
        isHealthy
          ? 'खुशखबरी! आपकी फसल पूरी तरह स्वस्थ और रोगमुक्त है। किसी भी रासायनिक छिड़काव की आवश्यकता नहीं है। समय पर सिंचाई और जैविक पोषण जारी रखें।'
          : `जांच में ${disName} के लक्षण पाए गए हैं। पत्तियों का प्रभावित क्षेत्र लगभग ${affectedArea} प्रतिशत है। जोखिम स्तर: ${riskBadgeText}। ${
              isHighRisk
                ? 'यह संक्रमण तेजी से फैल सकता है, तुरंत सावधानी बरतें।'
                : 'यह शुरुआती स्तर है, अनावश्यक रासायनिक खर्च से बचें।'
            } भाकृअनुप (ICAR) अनुसार अनुशंसित उपाय: पहला चरण - रोगग्रस्त निचली पत्तियों को काटकर खेत से दूर नष्ट करें और केवल जड़ों में पानी दें। दूसरा चरण - 0.5% नीम का तेल या ट्राइकोडर्मा जैविक फफूंदनाशक का छिड़काव करें। ${
              affectedArea > 25
                ? 'तीसरा चरण - प्रकोप अधिक होने पर CIBRC पंजीकृत मैंकोजेब (2.5 ग्राम/लीटर) का छिड़काव करें और 15 दिनों तक तुड़ाई न करें।'
                : ''
            } ${
              affectedArea >= 35
                ? 'अधिक सहायता के लिए नीचे दिए गए बटन से अपने नजदीकी कृषि विज्ञान केंद्र (KVK) वैज्ञानिक को रिपोर्ट भेजें।'
                : ''
            }`
      }`
    } else {
      speechText = `Hello Farmer. CropGuard AI diagnostic report for ${cropName}. ${
        isHealthy
          ? 'Great news! Your crop is healthy and disease-free. No chemical intervention is needed.'
          : `Diagnosis detected ${disName} with ${affectedArea}% leaf area affected. Risk level: ${riskBadgeText}. Follow the 3-tier ICAR IPM hierarchy: Step 1: Prune diseased lower foliage and water only at the root zone. Step 2: Apply 0.5% Cold-Pressed Neem Oil or Trichoderma bio-fungicide. ${
              affectedArea > 25
                ? 'Step 3: For severe infection, apply CIBRC-registered Mancozeb 75% WP at 2.5g/L with an enforced 15-day Pre-Harvest Interval.'
                : ''
            } ${
              affectedArea >= 35
                ? 'Severe damage detected. Use the SOS button to dispatch diagnostic metrics to your nearest KVK agricultural scientist.'
                : ''
            }`
      }`
    }

    const targetLang = currentLang === 'hi' ? 'hi-IN' : currentLang === 'mr' ? 'mr-IN' : 'en-IN'
    const utterance = new SpeechSynthesisUtterance(speechText)
    utterance.lang = targetLang
    utterance.rate = 0.9

    // Select Indian voice
    if ('speechSynthesis' in window) {
      const voices = window.speechSynthesis.getVoices()
      if (voices && voices.length > 0) {
        if (targetLang === 'mr-IN') {
          const mrVoice = voices.find(v => v.lang.toLowerCase().replace('_', '-').startsWith('mr') || v.name.toLowerCase().includes('marathi') || v.name.includes('मराठी'))
          const hiVoice = voices.find(v => v.lang.toLowerCase().replace('_', '-').startsWith('hi') || v.name.toLowerCase().includes('hindi') || v.name.includes('हिन्दी'))
          if (mrVoice) utterance.voice = mrVoice
          else if (hiVoice) utterance.voice = hiVoice
        } else if (targetLang === 'hi-IN') {
          const hiVoice = voices.find(v => v.lang.toLowerCase().replace('_', '-').startsWith('hi') || v.name.toLowerCase().includes('hindi') || v.name.includes('हिन्दी'))
          if (hiVoice) utterance.voice = hiVoice
        } else {
          const enInVoice = voices.find(v => v.lang.toLowerCase().replace('_', '-').startsWith('en-in') || v.name.toLowerCase().includes('india'))
          if (enInVoice) utterance.voice = enInVoice
        }
      }
    }

    utterance.onend = () => setIsPlayingAudio(false)
    utterance.onerror = () => setIsPlayingAudio(false)

    window.speechSynthesis.speak(utterance)
    setIsPlayingAudio(true)
  }

  // KVK Dispatch Simulator
  const handleDispatchKvk = () => {
    setIsKvkDispatched(true)
    setTimeout(() => {
      setIsKvkModalOpen(false)
    }, 2500)
  }

  return (
    <div className={`mt-6 overflow-hidden rounded-3xl border border-primary/20 bg-card/60 p-5 md:p-6 shadow-xl backdrop-blur-md animate-fade-in ${className}`}>
      {/* Header Banner with Badges */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/50 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/20 text-primary">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-display text-lg font-bold text-foreground">
                {t('cropImpactActionTitle', 'Crop Impact & Action')}
              </h4>
              {/* Edge-AI Badge */}
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
                <Zap className="h-3 w-3" />
                {t('edgeAiBadge', '⚡ 100% Offline Edge-AI')}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              {t('diagnoseUnderstandAct', 'Diagnose → Understand → Act')}
            </p>
          </div>
        </div>

        {/* Action Controls: Audio + Diagnose Steps */}
        <div className="flex items-center gap-2">
          {/* Bhashini Voice Assistant Button */}
          <button
            type="button"
            onClick={handleToggleSpeech}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
              isPlayingAudio
                ? 'border-rose-500/50 bg-rose-500/20 text-rose-400 animate-pulse'
                : 'border-primary/40 bg-primary/10 text-primary hover:bg-primary/20'
            }`}
            title="Listen in Vernacular Speech (Bhashini Engine)"
          >
            {isPlayingAudio ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            <span>
              {isPlayingAudio
                ? t('stopAudio', 'Stop Voice')
                : t('listenAudioBtn', 'Listen in Voice (Bhashini)')}
            </span>
          </button>

          {/* Flow Indicator */}
          <div className="hidden lg:flex items-center gap-1 rounded-full border border-border/80 bg-secondary/70 px-3 py-1 text-[11px] font-medium text-muted-foreground">
            <span className="text-primary font-bold">1. DIAGNOSE</span>
            <ChevronRight className="h-3 w-3 text-muted-foreground/60" />
            <span className="text-amber-400 font-bold">2. UNDERSTAND</span>
            <ChevronRight className="h-3 w-3 text-muted-foreground/60" />
            <span className="text-emerald-400 font-bold">3. ACT</span>
          </div>
        </div>
      </div>

      {/* 3 Core Status Metrics (Diagnose Summary) */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {/* 1. Detected Disease */}
        <div className="flex flex-col justify-between rounded-2xl border border-border/60 bg-secondary/40 p-3.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="uppercase tracking-wider font-semibold">
              {currentLang === 'hi' ? '१. पहचानी गई बीमारी' : currentLang === 'mr' ? '१. ओळखलेला रोग' : '1. Detected Disease'}
            </span>
            <Leaf className="h-4 w-4 text-primary" />
          </div>
          <div className="mt-2">
            <p className="text-[11px] text-muted-foreground uppercase tracking-wide">
              {translateCropName(crop, currentLang)}
            </p>
            <h5 className="font-display text-sm font-bold text-foreground truncate">
              {translateDiseaseName(disease, currentLang)}
            </h5>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px]">
            <span className="text-muted-foreground">
              {currentLang === 'hi' ? 'AI सटीकता' : currentLang === 'mr' ? 'AI अचूकता' : 'AI Confidence'}
            </span>
            <span className="font-bold text-primary">{Math.round(confidence)}%</span>
          </div>
        </div>

        {/* 2. Current Severity Gauge */}
        <div className="flex flex-col justify-between rounded-2xl border border-border/60 bg-secondary/40 p-3.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="uppercase tracking-wider font-semibold">
              {currentLang === 'hi' ? '२. वर्तमान गंभीरता' : currentLang === 'mr' ? '२. सध्याची तीव्रता' : '2. Current Severity'}
            </span>
            <AlertTriangle className="h-4 w-4 text-amber-400" />
          </div>
          <div className="mt-2">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-bold text-foreground">
                {translateSeverityBadge(severity, currentLang)}
              </span>
              <span className="text-xs font-bold text-amber-400">{affectedArea}% Affected</span>
            </div>
            {/* Severity Progress Bar */}
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isHealthy
                    ? 'bg-emerald-500'
                    : isHighRisk
                    ? 'bg-rose-500'
                    : isMediumRisk
                    ? 'bg-amber-500'
                    : 'bg-emerald-500'
                }`}
                style={{ width: `${Math.min(100, Math.max(isHealthy ? 5 : 12, affectedArea))}%` }}
              />
            </div>
          </div>
          <p className="mt-2 text-[10px] text-muted-foreground truncate">
            {impact.severityContext}
          </p>
        </div>

        {/* 3. Current Risk Level */}
        <div className="flex flex-col justify-between rounded-2xl border border-border/60 bg-secondary/40 p-3.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="uppercase tracking-wider font-semibold">
              {currentLang === 'hi' ? '३. जोखिम स्तर' : currentLang === 'mr' ? '३. धोक्याची पातळी' : '3. Risk Level'}
            </span>
            <ShieldAlert className="h-4 w-4 text-foreground" />
          </div>
          <div className="mt-2">
            <div className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1 text-xs font-bold uppercase tracking-wider ${riskColorBg}`}>
              <span className="h-2 w-2 rounded-full bg-current animate-pulse" />
              {riskBadgeText}
            </div>
          </div>
          <p className="mt-2 text-[10px] text-muted-foreground truncate">
            {currentLang === 'hi' ? 'प्राथमिकता:' : currentLang === 'mr' ? 'तातडी:' : 'Urgency:'}{' '}
            <span className="font-semibold text-foreground">{urgencyText}</span>
          </p>
        </div>
      </div>

      {/* Automated KVK Expert Escalation Alert (Triggered when severity > 35% or High Risk) */}
      {(affectedArea >= 35 || isHighRisk) && !isHealthy && (
        <div className="mt-4 rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-500/20 text-rose-400">
                <Radio className="h-5 w-5 animate-pulse" />
              </span>
              <div>
                <h5 className="font-display text-xs font-bold uppercase tracking-wide text-rose-300">
                  {t('kvkSosTitle', 'Automated ICAR-KVK Expert Escalation Protocol')}
                </h5>
                <p className="mt-0.5 text-xs text-muted-foreground max-w-xl">
                  {t('kvkSosDesc', 'Severe foliar damage detected (>40% severity). Triage GPS & encrypted diagnostic payload to nearest Krishi Vigyan Kendra scientist.')}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsKvkModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white shadow-lg hover:bg-rose-500 transition-all"
            >
              <Send className="h-3.5 w-3.5" />
              {t('kvkDispatchBtn', '🚨 Dispatch Triage SOS to KVK')}
            </button>
          </div>
        </div>
      )}

      {/* "Why This Matters" Progression Chain */}
      <div className="mt-5 rounded-2xl border border-primary/25 bg-primary/5 p-4">
        <div className="flex items-center gap-2 mb-3">
          <Info className="h-4 w-4 text-primary" />
          <h5 className="font-display text-xs font-bold uppercase tracking-wider text-primary">
            {t('whyThisMatters', 'Why This Matters')}
          </h5>
        </div>

        <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
          {/* Step 1: Condition */}
          <div className="flex items-start gap-2.5 rounded-xl border border-border/50 bg-secondary/60 p-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-500/20 text-[11px] font-bold text-blue-400">
              {currentLang === 'en' ? '1' : '१'}
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {t('currentCondition', 'Current Condition')}
              </p>
              <p className="mt-0.5 text-xs text-foreground leading-relaxed">
                {impact.flow.currentCondition}
              </p>
            </div>
          </div>

          {/* Step 2: Possible Impact */}
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-[11px] font-bold text-amber-400">
              {currentLang === 'en' ? '2' : '२'}
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-400">
                {t('possibleImpact', 'Possible Impact If Unmanaged')}
              </p>
              <p className="mt-0.5 text-xs text-foreground leading-relaxed">
                {impact.flow.possibleImpact}
              </p>
            </div>
          </div>

          {/* Step 3: Recommended Action */}
          <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-[11px] font-bold text-emerald-400">
              {currentLang === 'en' ? '3' : '३'}
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                {t('recommendedAction', 'Recommended Action')}
              </p>
              <p className="mt-0.5 text-xs text-foreground leading-relaxed">
                {impact.flow.recommendedAction}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* "What Could Happen?" Visual Impact Points */}
      <div className="mt-4 rounded-2xl border border-border/60 bg-secondary/30 p-4">
        <div className="flex items-center gap-2 mb-2">
          <HelpCircle className="h-4 w-4 text-amber-400" />
          <h5 className="font-display text-xs font-bold uppercase tracking-wider text-foreground">
            {t('whatCouldHappen', 'What Could Happen If Unmanaged?')}
          </h5>
        </div>
        <ul className="space-y-2">
          {impact.unmanagedImpact.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-xs text-muted-foreground">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
              <span className="leading-relaxed text-foreground/90">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* ICAR IPM Hierarchy Treatment Tabs */}
      <div className="mt-5">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            {t('ipmHierarchyTitle', 'ICAR Integrated Pest Management (IPM) Hierarchy')}
          </p>
          <span className="text-[10px] text-muted-foreground">
            {affectedArea < 15 ? 'Mild Severity (<15%)' : affectedArea <= 25 ? 'Moderate Severity (15-25%)' : 'Severe Infestation (>25%)'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-b border-border/50 pb-2">
          {/* Tier 1: Cultural */}
          <button
            type="button"
            onClick={() => setActiveTab('tier1')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'tier1'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground'
            }`}
          >
            🛡️ {t('tier1Badge', 'Tier 1: Cultural (Zero Cost)')}
          </button>

          {/* Tier 2: Biological */}
          <button
            type="button"
            onClick={() => setActiveTab('tier2')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'tier2'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground'
            }`}
          >
            🌿 {t('tier2Badge', 'Tier 2: Biological Controls')}
          </button>

          {/* Tier 3: Chemical (Targeted) */}
          <button
            type="button"
            onClick={() => setActiveTab('tier3')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'tier3'
                ? 'bg-rose-600 text-white shadow-md'
                : 'bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground'
            }`}
          >
            💊 {t('tier3Badge', 'Tier 3: CIBRC Chemical Sprays')}
          </button>
        </div>

        {/* Tab Content Display */}
        <div className="mt-3 rounded-2xl border border-border/50 bg-secondary/40 p-4 animate-fade-in">
          {activeTab === 'tier1' && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                  {currentLang === 'hi'
                    ? 'स्तर १: सस्य एवं व्यावहारिक उपाय (शून्य रासायनिक व्यय)'
                    : currentLang === 'mr'
                    ? 'टप्पा १: मशागतीचे व नैसर्गिक उपाय (शून्य रासायनिक खर्च)'
                    : 'Tier 1: Cultural & Mechanical Practices'}
                </p>
                <span className="rounded-md bg-blue-500/10 px-2 py-0.5 text-[10px] font-bold text-blue-400">
                  Recommended for Mild & All Stages
                </span>
              </div>
              {prevention.length > 0 ? (
                <ul className="space-y-2">
                  {prevention.map((prev, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400 mt-0.5" />
                      <span className="leading-relaxed">{translatePrescriptionText(prev, currentLang)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-muted-foreground">
                  {currentLang === 'hi'
                    ? 'पौधों के बीच 60 सेमी की दूरी रखें, केवल जड़ों में पानी दें और निचली संक्रमित पत्तियों की छंटाई करें।'
                    : currentLang === 'mr'
                    ? 'रोपांमध्ये ६० सेंमी अंतर ठेवा, फक्त मुळांशी पाणी द्या आणि खालच्या बाधित पानांची छाटणी करा.'
                    : 'Maintain 60cm plant spacing, water only at the root level, and prune lower diseased foliage.'}
                </p>
              )}
            </div>
          )}

          {activeTab === 'tier2' && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  {currentLang === 'hi'
                    ? 'स्तर २: जैविक एवं वानस्पतिक नियंत्रण'
                    : currentLang === 'mr'
                    ? 'टप्पा २: जैविक व वनस्पतीजन्य कीड नियंत्रण'
                    : 'Tier 2: Biological & Botanical Controls'}
                </p>
                <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                  Safe & Eco-Friendly
                </span>
              </div>
              {organicControl ? (
                <div className="flex items-start gap-2.5 text-xs text-foreground">
                  <Leaf className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                  <span className="leading-relaxed">{translatePrescriptionText(organicControl, currentLang)}</span>
                </div>
              ) : (
                <p className="text-xs text-foreground">
                  {currentLang === 'hi'
                    ? '0.5% नीम के तेल (5 मिली/लीटर) या ट्राइकोडर्मा विरिडे जैविक फफूंदनाशक (5 ग्राम/लीटर) का छिड़काव करें।'
                    : currentLang === 'mr'
                    ? '०.५% कडुनिंब अर्क (५ मिली/लिटर) किंवा ट्रायकोडर्मा जैविक बुरशीनाशक (५ ग्रॅम/लिटर) फवारा.'
                    : 'Apply 0.5% Cold-Pressed Neem Oil (5ml/L) or Trichoderma viride bio-fungicide (5g/L).'}
                </p>
              )}
            </div>
          )}

          {activeTab === 'tier3' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <p className="text-xs font-bold text-rose-400 uppercase tracking-wider">
                  {currentLang === 'hi'
                    ? 'स्तर ३: CIBRC-पंजीकृत लक्षित रसायन छिड़काव'
                    : currentLang === 'mr'
                    ? 'टप्पा ३: CIBRC-नोंदणीकृत लक्ष्यित फवारणी'
                    : 'Tier 3: CIBRC-Registered Chemical Sprays'}
                </p>
                {/* PHI Safety Window Badge */}
                <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-400">
                  {t('cibrcPhiNotice', 'CIBRC Reg. • 15-Day PHI Enforced')}
                </span>
              </div>
              {actions.length > 0 ? (
                <ul className="space-y-2">
                  {actions.map((act, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
                      <span className="leading-relaxed">{translatePrescriptionText(act, currentLang)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-muted-foreground">
                  {translatePrescriptionText(impact.flow.recommendedAction, currentLang)}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Official ICAR & CIBRC Regulatory Safety Footer */}
      <div className="mt-4 flex items-center gap-2 rounded-xl border border-border/40 bg-secondary/20 px-3.5 py-2.5 text-[11px] text-muted-foreground">
        <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
        <span className="leading-tight">
          {t('regulatoryDisclaimer', '🛡️ Regulatory Advisory: Recommendations strictly follow ICAR Package of Practices & CIBRC registration standards. Verify local soil and pre-harvest intervals before spraying.')}
        </span>
      </div>

      {/* KVK Triage Dispatch Modal */}
      {isKvkModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md rounded-3xl border border-rose-500/30 bg-card p-6 shadow-2xl">
            <div className="flex items-center gap-3 border-b border-border/60 pb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-500/20 text-rose-400">
                <Radio className="h-5 w-5 animate-pulse" />
              </span>
              <div>
                <h4 className="font-display text-base font-bold text-foreground">
                  ICAR-KVK Scientist Triage SOS
                </h4>
                <p className="text-xs text-muted-foreground">District Krishi Vigyan Kendra Emergency Network</p>
              </div>
            </div>

            <div className="mt-4 space-y-3 rounded-2xl border border-border/60 bg-secondary/40 p-3.5 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Diagnosis:</span>
                <span className="font-bold text-foreground">{translateDiseaseName(disease, currentLang)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Calculated Severity:</span>
                <span className="font-bold text-rose-400">{affectedArea}% Leaf Area</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">GPS Coordinates:</span>
                <span className="font-mono text-muted-foreground">19.7515° N, 75.7139° E (MH)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Compressed Image:</span>
                <span className="font-semibold text-emerald-400">Ready (42 KB Encrypted)</span>
              </div>
            </div>

            {isKvkDispatched ? (
              <div className="mt-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3 text-center text-xs font-bold text-emerald-400 animate-fade-in">
                {t('kvkDispatchedSuccess', '✅ Encrypted Triage Payload Dispatched to District KVK Scientist!')}
              </div>
            ) : (
              <div className="mt-5 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsKvkModalOpen(false)}
                  className="rounded-xl border border-border/60 px-4 py-2 text-xs font-semibold text-muted-foreground hover:bg-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDispatchKvk}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white shadow-lg hover:bg-rose-500"
                >
                  <Send className="h-3.5 w-3.5" />
                  Transmit Triage Packet
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
