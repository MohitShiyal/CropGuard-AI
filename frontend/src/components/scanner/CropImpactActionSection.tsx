import React, { useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Info,
  Leaf,
  ShieldAlert,
  Sparkles,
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
  const [activeTab, setActiveTab] = useState<'action' | 'organic' | 'prevention'>('action')

  const impact: DiseaseImpactInfo = getCropImpactData(crop, disease, currentLang)
  const isHealthy = disease.toLowerCase().includes('healthy')

  // Normalized Risk Label & Colors
  const normalizedRisk = (risk || 'low').toLowerCase()
  const isHighRisk = normalizedRisk === 'high' || normalizedRisk === 'critical'
  const isMediumRisk = normalizedRisk === 'moderate' || normalizedRisk === 'medium'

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

  return (
    <div className={`mt-6 overflow-hidden rounded-3xl border border-primary/20 bg-card/60 p-5 md:p-6 shadow-xl backdrop-blur-md animate-fade-in ${className}`}>
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/50 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/20 text-primary">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <h4 className="font-display text-lg font-bold text-foreground">
              {t('cropImpactActionTitle', 'Crop Impact & Action')}
            </h4>
            <p className="text-xs text-muted-foreground">
              {t('diagnoseUnderstandAct', 'Diagnose → Understand → Act')}
            </p>
          </div>
        </div>

        {/* Diagnose -> Understand -> Act Pills */}
        <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-border/80 bg-secondary/70 px-3 py-1 text-[11px] font-medium text-muted-foreground">
          <span className="text-primary font-bold">
            {currentLang === 'hi' ? '१. निदान' : currentLang === 'mr' ? '१. निदान' : '1. DIAGNOSE'}
          </span>
          <ChevronRight className="h-3 w-3 text-muted-foreground/60" />
          <span className="text-amber-400 font-bold">
            {currentLang === 'hi' ? '२. समझें' : currentLang === 'mr' ? '२. समजून घ्या' : '2. UNDERSTAND'}
          </span>
          <ChevronRight className="h-3 w-3 text-muted-foreground/60" />
          <span className="text-emerald-400 font-bold">
            {currentLang === 'hi' ? '३. कार्य करें' : currentLang === 'mr' ? '३. कृती करा' : '3. ACT'}
          </span>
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
              <span className="text-xs font-bold text-amber-400">{affectedArea}%</span>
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
              १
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
              २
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
              ३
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

      {/* Action Tabs Hub */}
      <div className="mt-5">
        <div className="flex flex-wrap items-center gap-2 border-b border-border/50 pb-2">
          <button
            type="button"
            onClick={() => setActiveTab('action')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'action'
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground'
            }`}
          >
            💊 {t('chemicalActionTab', 'Immediate Action')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('organic')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'organic'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground'
            }`}
          >
            🌿 {t('organicBioTab', 'Organic Bio-Control')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('prevention')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'prevention'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground'
            }`}
          >
            🛡️ {t('preventionTab', 'Prevention & Hygiene')}
          </button>
        </div>

        {/* Tab Content Display */}
        <div className="mt-3 rounded-2xl border border-border/50 bg-secondary/40 p-4 animate-fade-in">
          {activeTab === 'action' && (
            <div>
              <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">
                {currentLang === 'hi'
                  ? 'अनुशंसित रासायनिक एवं व्यावहारिक उपाय'
                  : currentLang === 'mr'
                  ? 'शिफारस केलेले रासायनिक व व्यावहारिक उपाय'
                  : 'Recommended Chemical & Cultural Measures'}
              </p>
              {actions.length > 0 ? (
                <ul className="space-y-2">
                  {actions.map((act, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary mt-0.5" />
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

          {activeTab === 'organic' && (
            <div>
              <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">
                {currentLang === 'hi'
                  ? 'जैविक एवं प्राकृतिक समाधान'
                  : currentLang === 'mr'
                  ? 'जैविक व नैसर्गिक उपाय'
                  : 'Organic & Biological Solutions'}
              </p>
              {organicControl ? (
                <div className="flex items-start gap-2.5 text-xs text-foreground">
                  <Leaf className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                  <span className="leading-relaxed">{translatePrescriptionText(organicControl, currentLang)}</span>
                </div>
              ) : (
                <p className="text-xs text-foreground">
                  {currentLang === 'hi'
                    ? 'नीम के तेल (0.5%) या ट्राइकोडर्मा विरिडे जैविक फफूंदनाशक का छिड़काव करें।'
                    : currentLang === 'mr'
                    ? '०.५% कडुनिंब अर्क किंवा ट्रायकोडर्मा जैविक बुरशीनाशक फवारा.'
                    : 'Apply 0.5% Cold-Pressed Neem Oil or Trichoderma viride bio-fungicide.'}
                </p>
              )}
            </div>
          )}

          {activeTab === 'prevention' && (
            <div>
              <p className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-2">
                {currentLang === 'hi'
                  ? 'दीर्घकालिक बचाव एवं सुरक्षा प्रोटोकॉल'
                  : currentLang === 'mr'
                  ? 'दीर्घकालीन प्रतिबंध व सुरक्षा नियम'
                  : 'Long-Term Prevention Protocols'}
              </p>
              {prevention.length > 0 ? (
                <ul className="space-y-2">
                  {prevention.map((prev, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400 mt-0.5" />
                      <span className="leading-relaxed">{translatePrescriptionText(prev, currentLang)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-muted-foreground">
                  {currentLang === 'hi'
                    ? 'उचित जल निकासी बनाए रखें, पौधों में पर्याप्त दूरी रखें और फसल चक्र अपनाएं।'
                    : currentLang === 'mr'
                    ? 'पाण्याचा चांगला निचरा ठेवा, योग्य अंतर ठेवा आणि फेरपालट करा.'
                    : 'Maintain field drainage, adequate vine spacing, and practice 2-3 year crop rotation.'}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
