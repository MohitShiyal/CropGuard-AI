'use client'

import { useRef, useState } from 'react'
import { Camera, ImageIcon, RefreshCw, Sun, Focus, Leaf, X } from 'lucide-react'
import { ScreenHeader } from '../screen-header'
import { useLanguage } from '@/context/LanguageContext'
import { LanguageToggle } from '../components/language-toggle'

export function ScanScreen({
  onBack,
  onAnalyze,
}: {
  onBack: () => void
  onAnalyze: (file: File | Blob, previewUrl: string, crop: string) => void
}) {
  const { t } = useLanguage()
  const [fileInstance, setFileInstance] = useState<File | Blob | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [selectedCrop, setSelectedCrop] = useState<string>('Tomato')
  const cameraRef = useRef<HTMLInputElement>(null)
  const galleryRef = useRef<HTMLInputElement>(null)

  const CROPS_DATA = [
    { key: 'Tomato', labelKey: 'cropTomato' },
    { key: 'Potato', labelKey: 'cropPotato' },
    { key: 'Rice', labelKey: 'cropRice' },
  ] as const

  const SAMPLES_DATA = [
    { src: '/images/leaf-tomato.png', labelKey: 'sampleTomato', crop: 'Tomato' },
    { src: '/images/leaf-wheat.png', labelKey: 'sampleWheat', crop: 'Tomato' },
    { src: '/images/leaf-healthy.png', labelKey: 'sampleHealthy', crop: 'Tomato' },
  ]

  const PHOTO_TIPS = [
    { icon: Sun, text: t('photoTip1') },
    { icon: Focus, text: t('photoTip2') },
    { icon: Leaf, text: t('photoTip3') },
  ]

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (f) {
      setFileInstance(f)
      setPreviewUrl(URL.createObjectURL(f))
    }
    e.target.value = ''
  }

  async function handleSampleSelect(sample: (typeof SAMPLES_DATA)[number]) {
    setSelectedCrop(sample.crop)
    setPreviewUrl(sample.src)
    try {
      const res = await fetch(sample.src)
      const blob = await res.blob()
      setFileInstance(blob)
    } catch {
      setFileInstance(null)
    }
  }

  function handleClear() {
    setFileInstance(null)
    setPreviewUrl(null)
  }

  function handleAnalyzeClick() {
    if (fileInstance && previewUrl) {
      onAnalyze(fileInstance, previewUrl, selectedCrop)
    }
  }

  return (
    <div className="pb-6">
      <div className="flex items-center justify-between pr-4">
        <div className="flex-1">
          <ScreenHeader
            title={t('scanScreenTitle')}
            subtitle={t('scanScreenSubtitle')}
            onBack={onBack}
          />
        </div>
        <div className="mt-3">
          <LanguageToggle />
        </div>
      </div>

      <input ref={cameraRef} type="file" accept="image/*" capture="environment" hidden onChange={handleFile} />
      <input ref={galleryRef} type="file" accept="image/*" hidden onChange={handleFile} />

      <div className="px-5">
        {/* Crop selector */}
        <div className="mb-4">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t('selectCropType')}
          </label>
          <div className="grid grid-cols-3 gap-2">
            {CROPS_DATA.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setSelectedCrop(c.key)}
                className={`min-h-10 rounded-xl border text-sm font-semibold transition-all ${
                  selectedCrop === c.key
                    ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                    : 'border-border bg-card text-foreground hover:bg-secondary'
                }`}
              >
                {t(c.labelKey, c.key)}
              </button>
            ))}
          </div>
        </div>

        {/* Capture / preview card */}
        {previewUrl ? (
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
            <img
              src={previewUrl}
              alt="The crop photo you selected"
              width={720}
              height={720}
              className="aspect-square w-full object-cover"
            />
            <button
              type="button"
              onClick={handleClear}
              aria-label="Remove photo"
              className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-foreground/70 text-primary-foreground backdrop-blur transition-colors hover:bg-foreground/85"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="absolute bottom-3 left-3 rounded-full bg-risk-low px-3 py-1 text-xs font-semibold text-risk-low-foreground">
              {t('photoReady')} · {selectedCrop}
            </span>
          </div>
        ) : (
          <div className="flex aspect-square w-full flex-col items-center justify-center gap-4 rounded-3xl border-2 border-dashed border-border bg-card px-6 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <Camera className="h-9 w-9" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-lg font-bold">{t('addCropPhoto')}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground text-pretty">
                {t('pointCameraPrompt')}
              </p>
            </div>
          </div>
        )}

        {/* Capture actions */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => cameraRef.current?.click()}
            className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-primary text-sm font-semibold text-primary-foreground transition-transform active:scale-[0.98]"
          >
            <Camera className="h-5 w-5" aria-hidden="true" />
            {t('takePhotoBtn')}
          </button>
          <button
            type="button"
            onClick={() => galleryRef.current?.click()}
            className="flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-border bg-card text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            <ImageIcon className="h-5 w-5" aria-hidden="true" />
            {t('chooseGalleryBtn')}
          </button>
        </div>

        {/* Sample fallback */}
        <div className="mt-4">
          <p className="text-xs font-medium text-muted-foreground">{t('noPhotoHandy')}</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {SAMPLES_DATA.map((s) => (
              <button
                key={s.src}
                type="button"
                onClick={() => handleSampleSelect(s)}
                className={`group overflow-hidden rounded-xl border transition-colors ${
                  previewUrl === s.src ? 'border-primary ring-2 ring-primary/40' : 'border-border hover:border-primary'
                }`}
              >
                <img
                  src={s.src}
                  alt={t(s.labelKey)}
                  width={120}
                  height={120}
                  className="aspect-square w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Photo tips */}
        <div className="mt-6 rounded-2xl bg-secondary p-4">
          <p className="text-sm font-semibold text-secondary-foreground">{t('tipsForGoodPhoto')}</p>
          <ul className="mt-2.5 space-y-2.5">
            {PHOTO_TIPS.map((tip, idx) => {
              const Icon = tip.icon
              return (
                <li key={idx} className="flex items-center gap-2.5 text-sm text-secondary-foreground/90">
                  <Icon className="h-4.5 w-4.5 flex-shrink-0 text-primary" aria-hidden="true" />
                  <span className="leading-snug">{tip.text}</span>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Analyze button */}
        <button
          type="button"
          disabled={!fileInstance || !previewUrl}
          onClick={handleAnalyzeClick}
          className="mt-5 flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-primary text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:shadow-none"
        >
          {previewUrl ? (
            <>
              <RefreshCw className="h-5 w-5" aria-hidden="true" />
              {t('analyzeCropWithAiBtn')}
            </>
          ) : (
            t('addPhotoToAnalyze')
          )}
        </button>
      </div>
    </div>
  )
}
