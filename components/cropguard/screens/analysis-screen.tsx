'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Check, Loader2, X, ScanLine } from 'lucide-react'
import { ANALYSIS_STAGES } from '@/lib/cropguard-data'
import { cn } from '@/lib/utils'

const STAGE_MS = 1200

export function AnalysisScreen({
  image,
  onDone,
  onCancel,
}: {
  image: string
  onDone: () => void
  onCancel: () => void
}) {
  const [stage, setStage] = useState(0)

  useEffect(() => {
    if (stage >= ANALYSIS_STAGES.length) {
      const t = setTimeout(onDone, 600)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setStage((s) => s + 1), STAGE_MS)
    return () => clearTimeout(t)
  }, [stage, onDone])

  const done = stage >= ANALYSIS_STAGES.length

  return (
    <div className="flex min-h-dvh flex-col px-5 pb-8 pt-5">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onCancel}
          aria-label="Cancel analysis"
          className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Scanning preview */}
      <div className="mx-auto mt-2 w-full max-w-[280px]">
        <div className="relative overflow-hidden rounded-3xl border border-border">
          <Image
            src={image || '/placeholder.svg'}
            alt="The crop photo being analyzed"
            width={560}
            height={560}
            className="aspect-square w-full object-cover"
            unoptimized
          />
          <div className="absolute inset-0 bg-primary/10" />
          {!done && (
            <div className="pointer-events-none absolute inset-x-0 top-0 h-full">
              <div className="animate-scan h-1/3 w-full bg-gradient-to-b from-transparent via-primary/40 to-primary/70" />
            </div>
          )}
          <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-foreground/70 px-3 py-1 text-xs font-medium text-primary-foreground backdrop-blur">
            <ScanLine className="h-3.5 w-3.5" aria-hidden="true" />
            {done ? 'Analysis complete' : 'Scanning leaf…'}
          </span>
        </div>
      </div>

      <div className="mt-7 text-center">
        <h1 className="font-display text-xl font-extrabold tracking-tight">Analyzing your crop</h1>
        <p className="mt-1 text-sm text-muted-foreground">This takes just a few seconds. Please wait.</p>
      </div>

      {/* Stages */}
      <ol className="mx-auto mt-6 w-full max-w-sm space-y-2.5" aria-live="polite">
        {ANALYSIS_STAGES.map((label, i) => {
          const complete = i < stage
          const active = i === stage && !done
          return (
            <li
              key={label}
              className={cn(
                'flex items-center gap-3 rounded-2xl border p-3.5 transition-colors',
                complete && 'border-risk-low/30 bg-risk-low-soft',
                active && 'border-primary bg-card',
                !complete && !active && 'border-border bg-card opacity-60',
              )}
            >
              <span
                className={cn(
                  'flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full',
                  complete && 'bg-risk-low text-risk-low-foreground',
                  active && 'bg-primary text-primary-foreground',
                  !complete && !active && 'bg-muted text-muted-foreground',
                )}
              >
                {complete ? (
                  <Check className="h-4.5 w-4.5" aria-hidden="true" />
                ) : active ? (
                  <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
                ) : (
                  <span className="text-xs font-semibold">{i + 1}</span>
                )}
              </span>
              <span
                className={cn(
                  'text-sm font-medium',
                  complete ? 'text-risk-low' : active ? 'text-foreground' : 'text-muted-foreground',
                )}
              >
                {label}
              </span>
              <span className="ml-auto text-xs font-medium text-muted-foreground">
                {complete ? 'Done' : active ? 'Working…' : 'Waiting'}
              </span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
