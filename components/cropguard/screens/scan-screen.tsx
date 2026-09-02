'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, Camera, ImageIcon, RefreshCw, Sun, Focus, Leaf, X } from 'lucide-react'
import { ScreenHeader } from '../screen-header'

const PHOTO_TIPS = [
  { icon: Sun, text: 'Use daylight — avoid shadows and flash.' },
  { icon: Focus, text: 'Hold steady and fill the frame with one leaf.' },
  { icon: Leaf, text: 'Show the spots or damaged area clearly.' },
]

const SAMPLES = [
  { src: '/images/leaf-tomato.png', label: 'Tomato leaf' },
  { src: '/images/leaf-wheat.png', label: 'Wheat leaf' },
  { src: '/images/leaf-healthy.png', label: 'Healthy leaf' },
]

export function ScanScreen({
  onBack,
  onAnalyze,
}: {
  onBack: () => void
  onAnalyze: (image: string) => void
}) {
  const [image, setImage] = useState<string | null>(null)
  const cameraRef = useRef<HTMLInputElement>(null)
  const galleryRef = useRef<HTMLInputElement>(null)

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) setImage(URL.createObjectURL(file))
    e.target.value = ''
  }

  return (
    <div className="pb-6">
      <ScreenHeader title="Scan Your Crop" subtitle="Take or choose a clear leaf photo" onBack={onBack} />

      <input ref={cameraRef} type="file" accept="image/*" capture="environment" hidden onChange={handleFile} />
      <input ref={galleryRef} type="file" accept="image/*" hidden onChange={handleFile} />

      <div className="px-5">
        {/* Capture / preview card */}
        {image ? (
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
            <Image
              src={image || '/placeholder.svg'}
              alt="The crop photo you selected"
              width={720}
              height={720}
              className="aspect-square w-full object-cover"
              unoptimized
            />
            <button
              type="button"
              onClick={() => setImage(null)}
              aria-label="Remove photo"
              className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-foreground/70 text-primary-foreground backdrop-blur transition-colors hover:bg-foreground/85"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="absolute bottom-3 left-3 rounded-full bg-risk-low px-3 py-1 text-xs font-semibold text-risk-low-foreground">
              Photo ready
            </span>
          </div>
        ) : (
          <div className="flex aspect-square w-full flex-col items-center justify-center gap-4 rounded-3xl border-2 border-dashed border-border bg-card px-6 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <Camera className="h-9 w-9" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-lg font-bold">Add a crop photo</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground text-pretty">
                Point your camera at a leaf, or pick a photo from your gallery.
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
            Take Photo
          </button>
          <button
            type="button"
            onClick={() => galleryRef.current?.click()}
            className="flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-border bg-card text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            <ImageIcon className="h-5 w-5" aria-hidden="true" />
            Choose from Gallery
          </button>
        </div>

        {/* Sample fallback */}
        <div className="mt-4">
          <p className="text-xs font-medium text-muted-foreground">No photo handy? Try a sample:</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {SAMPLES.map((s) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setImage(s.src)}
                className="group overflow-hidden rounded-xl border border-border transition-colors hover:border-primary"
              >
                <Image
                  src={s.src || '/placeholder.svg'}
                  alt={s.label}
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
          <p className="text-sm font-semibold text-secondary-foreground">Tips for a good photo</p>
          <ul className="mt-2.5 space-y-2.5">
            {PHOTO_TIPS.map((tip) => {
              const Icon = tip.icon
              return (
                <li key={tip.text} className="flex items-center gap-2.5 text-sm text-secondary-foreground/90">
                  <Icon className="h-4.5 w-4.5 flex-shrink-0 text-primary" aria-hidden="true" />
                  <span className="leading-snug">{tip.text}</span>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Analyze */}
        <button
          type="button"
          disabled={!image}
          onClick={() => image && onAnalyze(image)}
          className="mt-5 flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-primary text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:shadow-none"
        >
          {image ? (
            <>
              <RefreshCw className="h-5 w-5" aria-hidden="true" />
              Analyze Crop
            </>
          ) : (
            'Add a photo to analyze'
          )}
        </button>
      </div>
    </div>
  )
}
