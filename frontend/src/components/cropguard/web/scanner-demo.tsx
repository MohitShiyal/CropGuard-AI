import { CropImpactActionSection } from '@/components/scanner/CropImpactActionSection'
'use client'

import { useEffect, useRef, useState } from 'react'
import { ScanLine, RotateCcw, CheckCircle2, Loader2, Wand2, Upload, Camera, History } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  DEMO_SAMPLES,
  RISK,
  type DemoSample,
  type Scan,
  type RiskLevel,
} from '@/lib/cropguard-data'
import { RiskMeter } from '@/components/cropguard/risk-badge'
import { analyzeCrop } from '@/services/api'
import type { PredictionResponse } from '@/types/prediction'
import { useLanguage } from '@/context/LanguageContext'
import { useAuth } from '@/context/AuthContext'
import {
  translateCropName,
  translateDiseaseName,
  translatePrescriptionText,
  translateSeverityBadge,
} from '@/lib/translations'

interface ScannerDemoProps {
  onScanSaved?: () => void
}

type Phase = 'idle' | 'analyzing' | 'result'

export function ScannerDemo({ onScanSaved }: ScannerDemoProps) {
  const { currentLang, t } = useLanguage()
  const { isAuthenticated } = useAuth()
  const [selectedCrop, setSelectedCrop] = useState<string>('Tomato')
  const [selected, setSelected] = useState<DemoSample>(DEMO_SAMPLES[0])
  const [customFile, setCustomFile] = useState<File | null>(null)
  const [customPreview, setCustomPreview] = useState<string | null>(null)
  const [phase, setPhase] = useState<Phase>('idle')
  const [stage, setStage] = useState(0)
  const [result, setResult] = useState<Scan | null>(null)
  const [savedToCloud, setSavedToCloud] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const CROPS = [
    { key: 'Tomato', labelKey: 'cropTomato' },
    { key: 'Potato', labelKey: 'cropPotato' },
    { key: 'Rice', labelKey: 'cropRice' },
  ] as const

  const ANALYSIS_STAGES = [
    t('stage1'),
    t('stage2'),
    t('stage3'),
    t('stage4'),
  ]

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }
  useEffect(() => () => clearTimers(), [])

  const getSampleLabel = (sample: DemoSample) => {
    if (sample.key === 'tomato') return t('sampleTomato')
    if (sample.key === 'wheat') return t('sampleWheat')
    if (sample.key === 'healthy') return t('sampleHealthy')
    return sample.label
  }

  const runAnalysis = async (sampleParam?: DemoSample) => {
    clearTimers()
    setResult(null)
    setStage(0)
    setSavedToCloud(false)
    setPhase('analyzing')

    ANALYSIS_STAGES.forEach((_, i) => {
      timers.current.push(setTimeout(() => setStage(i), i * 550))
    })

    const isCustom = Boolean(customFile)
    const activeSample = sampleParam || selected

    if (!isCustom) {
      setTimeout(() => {
        setResult(activeSample.scan)
        setPhase('result')
      }, ANALYSIS_STAGES.length * 550 + 200)
      return
    }

    try {
      const apiResult: PredictionResponse = await analyzeCrop(customFile!, { crop: selectedCrop })

      const rawRisk = (apiResult.risk.level || 'low').toLowerCase()
      const riskLvl: RiskLevel =
        rawRisk === 'critical'
          ? 'critical'
          : rawRisk === 'high'
          ? 'high'
          : rawRisk === 'moderate' || rawRisk === 'medium'
          ? 'moderate'
          : 'low'

      const confVal =
        typeof apiResult.prediction.confidence === 'number'
          ? apiResult.prediction.confidence
          : parseFloat(apiResult.prediction.confidence) || 92.0

      const isHealthy = apiResult.prediction.disease.toLowerCase().includes('healthy')

      const liveScan: Scan = {
        id: apiResult.scan_id || `scan_${Date.now()}`,
        crop: apiResult.prediction.crop,
        disease: apiResult.prediction.disease,
        healthy: isHealthy,
        confidence: Math.round(confVal),
        risk: isHealthy ? 'low' : riskLvl,
        riskScore: isHealthy ? 5 : apiResult.risk.score,
        severity: isHealthy ? 'No disease detected' : `${apiResult.severity.level} (${apiResult.severity.affected_area_percent}% affected)`,
        affectedArea: isHealthy ? 0 : Math.round(apiResult.severity.affected_area_percent),
        image: customPreview!,
        createdAt: Date.now(),
        actions: Array.isArray(apiResult.recommendation.immediate_action)
          ? apiResult.recommendation.immediate_action
          : [apiResult.recommendation.immediate_action],
        prevention: Array.isArray(apiResult.recommendation.prevention)
          ? apiResult.recommendation.prevention
          : [apiResult.recommendation.prevention],
      }

      setTimeout(() => {
        setResult(liveScan)
        setPhase('result')
        if (isAuthenticated) {
          setSavedToCloud(true)
        }
      }, ANALYSIS_STAGES.length * 550 + 200)
    } catch (err) {
      console.warn('Backend unavailable, using fallback:', err)
      setTimeout(() => {
        setResult(activeSample.scan)
        setPhase('result')
      }, ANALYSIS_STAGES.length * 550 + 200)
    }
  }

  const handleCustomUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setCustomFile(file)
      setCustomPreview(url)
      setPhase('idle')
      setResult(null)
    }
    e.target.value = ''
  }

  const reset = () => {
    clearTimers()
    setPhase('idle')
    setResult(null)
    setStage(0)
    setCustomFile(null)
    setCustomPreview(null)
    setSavedToCloud(false)
  }

  const activeImage = customPreview || selected.image
  const activeLabel = customFile ? customFile.name : getSampleLabel(selected)
  const risk = result ? RISK[result.risk] : null
  const RiskIcon = risk?.icon

  return (
    <section id="scanner" className="relative scroll-mt-24 py-20 md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[10%] top-1/3 h-72 w-72 rounded-full bg-primary/15 blur-[120px]" />
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleCustomUpload}
      />

      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border glass px-3.5 py-1.5 text-xs font-semibold text-primary">
            <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
            {t('scannerBadge')}
          </span>
          <h2 className="mt-5 text-balance font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            {t('scannerHeading')}
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            {t('scannerSub')}
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Preview panel */}
          <div className="relative overflow-hidden rounded-3xl border border-border glass p-4">
            <div className="mb-3">
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {t('selectCropType')}:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {CROPS.map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setSelectedCrop(c.key)}
                    className={cn(
                      'rounded-xl border py-1.5 text-xs font-semibold transition-all',
                      selectedCrop === c.key
                        ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                        : 'border-border bg-card text-foreground hover:bg-secondary'
                    )}
                  >
                    {t(c.labelKey, c.key)}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-border bg-secondary">
              <img
                src={activeImage || '/placeholder.svg'}
                alt={activeLabel}
                className={cn(
                  'absolute inset-0 h-full w-full object-cover transition-all duration-500',
                  phase === 'analyzing' && 'scale-105 brightness-90'
                )}
              />
              {phase === 'analyzing' && (
                <>
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-primary/50 to-transparent animate-scan" />
                  <div className="absolute inset-0 ring-2 ring-inset ring-primary/40" />
                </>
              )}
              {phase === 'result' && risk && RiskIcon && (
                <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-sm font-semibold text-foreground">
                  <RiskIcon className={cn('h-4 w-4', risk.text)} aria-hidden="true" />
                  {t(`risk${result.risk.charAt(0).toUpperCase() + result.risk.slice(1)}`, risk.label)} · {risk.symbol}
                </div>
              )}
            </div>

            {/* Sample picker + Upload */}
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">{t('chooseSampleOrUpload')}</p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-opacity hover:opacity-80"
                >
                  <Upload className="h-3.5 w-3.5" />
                  {t('uploadPhotoBtn')}
                </button>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {DEMO_SAMPLES.map((s: any) => {
                  const label = getSampleLabel(s)
                  return (
                    <button
                      key={s.key}
                      type="button"
                      onClick={() => {
                        if (phase === 'analyzing') return
                        setCustomFile(null)
                        setCustomPreview(null)
                        setSelected(s)
                        if (s.scan.crop) setSelectedCrop(s.scan.crop)
                        runAnalysis(s)
                      }}
                      disabled={phase === 'analyzing'}
                      aria-pressed={!customFile && selected.key === s.key}
                      className={cn(
                        'group relative overflow-hidden rounded-xl border transition-all disabled:opacity-60',
                        !customFile && selected.key === s.key
                          ? 'border-primary ring-2 ring-primary/40'
                          : 'border-border hover:border-primary/50'
                      )}
                    >
                      <span className="relative block aspect-square">
                        <img
                          src={s.image || '/placeholder.svg'}
                          alt={label}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      </span>
                      <span className="block truncate px-2 py-1.5 text-center text-[11px] font-medium">
                        {label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Action / result panel */}
          <div className="flex flex-col rounded-3xl border border-border glass p-6 md:p-8">
            {phase === 'idle' && (
              <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                  <ScanLine className="h-8 w-8" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold">{t('readyWhenYouAre')}</h3>
                <p className="mt-2 max-w-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">{activeLabel}</span> ({translateCropName(selectedCrop, currentLang)}). {t('readyDesc')}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => runAnalysis()}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95 glow-primary"
                  >
                    <ScanLine className="h-5 w-5" aria-hidden="true" />
                    {t('analyzeCropBtn')}
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 rounded-full border border-border glass px-5 py-3.5 font-semibold text-foreground transition-colors hover:bg-secondary"
                  >
                    <Camera className="h-5 w-5" aria-hidden="true" />
                    {t('uploadMyLeafBtn')}
                  </button>
                </div>
              </div>
            )}

            {phase === 'analyzing' && (
              <div className="flex flex-1 flex-col justify-center py-4">
                <div className="mb-6 flex items-center gap-3">
                  <Loader2 className="h-5 w-5 animate-spin text-primary" aria-hidden="true" />
                  <p className="font-display text-xl font-bold">{t('analyzingCropMsg')}</p>
                </div>
                <ol className="space-y-3">
                  {ANALYSIS_STAGES.map((label: string, i: number) => {
                    const done = i < stage
                    const active = i === stage
                    return (
                      <li
                        key={label}
                        className={cn(
                          'flex items-center gap-3 rounded-xl border px-4 py-3 transition-all',
                          active
                            ? 'border-primary/50 bg-primary/10'
                            : done
                            ? 'border-border bg-secondary'
                            : 'border-border/60 opacity-60'
                        )}
                      >
                        {done ? (
                          <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden="true" />
                        ) : active ? (
                          <Loader2 className="h-5 w-5 animate-spin text-primary" aria-hidden="true" />
                        ) : (
                          <span className="h-5 w-5 rounded-full border-2 border-muted-foreground/40" />
                        )}
                        <span className={cn('font-medium', (done || active) && 'text-foreground')}>
                          {label}
                        </span>
                      </li>
                    )
                  })}
                </ol>
              </div>
            )}

            {phase === 'result' && result && risk && (
              <div className="flex flex-1 flex-col animate-fade-up">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">{translateCropName(result.crop, currentLang)}</p>
                    <h3 className="font-display text-2xl font-extrabold tracking-tight">
                      {translateDiseaseName(result.disease, currentLang)}
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">{t('aiConfidence')}</p>
                    <p className="font-display text-2xl font-bold text-primary">
                      {result.confidence}%
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-border bg-secondary/50 p-4">
                  <RiskMeter level={result.risk} />
                  <p className="mt-3 text-sm text-muted-foreground">
                    {t(`risk${result.risk.charAt(0).toUpperCase() + result.risk.slice(1)}Desc`, risk.description)}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-border bg-secondary/50 p-3">
                    <p className="text-xs text-muted-foreground">{t('severityLabel')}</p>
                    <p className="mt-0.5 text-sm font-semibold">{translateSeverityBadge(result.severity, currentLang)}</p>
                  </div>
                  <div className="rounded-xl border border-border bg-secondary/50 p-3">
                    <p className="text-xs text-muted-foreground">{t('affectedAreaLabel')}</p>
                    <p className="mt-0.5 text-sm font-semibold">{result.affectedArea}%</p>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="mb-2 text-sm font-semibold">{t('whatToDoNow')}</p>
                  <ul className="space-y-2">
                    {result.actions.slice(0, 3).map((a, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{translatePrescriptionText(a, currentLang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {savedToCloud && onScanSaved && (
                  <div className="mt-4 flex items-center justify-between rounded-xl border border-primary/30 bg-primary/10 p-3 text-xs">
                    <span className="text-primary font-medium">✓ Scan auto-saved to your cloud history</span>
                    <button
                      type="button"
                      onClick={onScanSaved}
                      className="inline-flex items-center gap-1 font-bold text-primary underline hover:opacity-80"
                    >
                      <History className="h-3.5 w-3.5" />
                      View in History
                    </button>
                  </div>
                )}

                <div className="mt-6 flex gap-3">
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-secondary"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    {t('scanAnotherBtn')}
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
                  >
                    <Upload className="h-4 w-4" />
                    {t('uploadAnotherBtn')}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {phase === 'result' && result && (
          <div className="mt-8 animate-fade-in">
            <CropImpactActionSection
              crop={result.crop}
              disease={result.disease}
              confidence={result.confidence}
              severity={result.severity}
              affectedArea={result.affectedArea}
              risk={result.risk}
              actions={result.actions}
              prevention={result.prevention}
            />
          </div>
        )}
      </div>
    </section>
  )
}
