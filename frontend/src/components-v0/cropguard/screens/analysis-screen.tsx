'use client'

import { useEffect, useState, useRef } from 'react'
import { Check, Loader2, X, ScanLine, AlertCircle, RefreshCw } from 'lucide-react'
import { ANALYSIS_STAGES } from '@/lib/cropguard-data'
import { cn } from '@/lib/utils'
import { analyzeCrop } from '@/services/api'
import type { PredictionResponse } from '@/types/prediction'

const STAGE_MS = 600

export function AnalysisScreen({
  image,
  file,
  crop = 'Tomato',
  onSuccess,
  onCancel,
}: {
  image: string
  file: File | Blob | null
  crop?: string
  onSuccess: (result: PredictionResponse, previewUrl: string) => void
  onCancel: () => void
}) {
  const [stage, setStage] = useState(0)
  const [apiResult, setApiResult] = useState<PredictionResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [retrying, setRetrying] = useState(false)
  const isMounted = useRef(true)

  async function executeAnalysis() {
    setError(null)
    setStage(0)
    try {
      let targetBlob: File | Blob
      if (file) {
        targetBlob = file
      } else {
        const res = await fetch(image)
        targetBlob = await res.blob()
      }

      const result = await analyzeCrop(targetBlob, { crop })
      if (!isMounted.current) return
      setApiResult(result)
    } catch (err: any) {
      if (!isMounted.current) return
      console.error('Analysis API call error:', err)
      setError(
        err.message ||
          'Failed to communicate with AI Backend. Please ensure the backend is running on http://localhost:8000.'
      )
    }
  }

  useEffect(() => {
    isMounted.current = true
    executeAnalysis()
    return () => {
      isMounted.current = false
    }
  }, [image, file, crop, retrying])

  useEffect(() => {
    if (error) return
    if (stage < ANALYSIS_STAGES.length) {
      const t = setTimeout(() => {
        if (isMounted.current) setStage((s) => s + 1)
      }, STAGE_MS)
      return () => clearTimeout(t)
    } else if (stage >= ANALYSIS_STAGES.length && apiResult) {
      const t = setTimeout(() => {
        if (isMounted.current) onSuccess(apiResult, image)
      }, 400)
      return () => clearTimeout(t)
    }
  }, [stage, apiResult, error, onSuccess, image])

  const done = stage >= ANALYSIS_STAGES.length && !!apiResult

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
          <img
            src={image || '/placeholder.svg'}
            alt="The crop photo being analyzed"
            width={560}
            height={560}
            className="aspect-square w-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/10" />
          {!done && !error && (
            <div className="pointer-events-none absolute inset-x-0 top-0 h-full">
              <div className="animate-scan h-1/3 w-full bg-gradient-to-b from-transparent via-primary/40 to-primary/70" />
            </div>
          )}
          <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-foreground/70 px-3 py-1 text-xs font-medium text-primary-foreground backdrop-blur">
            <ScanLine className="h-3.5 w-3.5" aria-hidden="true" />
            {error ? 'Analysis halted' : done ? 'Analysis complete' : 'Scanning leaf…'}
          </span>
        </div>
      </div>

      {error ? (
        <div className="mx-auto mt-6 w-full max-w-sm rounded-3xl border border-risk-critical/30 bg-risk-critical-soft p-5 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-risk-critical text-risk-critical-foreground">
            <AlertCircle className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="mt-3 font-display text-lg font-bold text-risk-critical">Analysis Failed</h2>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground text-pretty">
            {error}
          </p>
          <div className="mt-5 flex gap-2.5">
            <button
              type="button"
              onClick={onCancel}
              className="min-h-11 flex-1 rounded-2xl border border-border bg-card text-xs font-semibold hover:bg-secondary"
            >
              Back to Scan
            </button>
            <button
              type="button"
              onClick={() => setRetrying((r) => !r)}
              className="flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-2xl bg-primary text-xs font-semibold text-primary-foreground"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Retry
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="mt-7 text-center">
            <h1 className="font-display text-xl font-extrabold tracking-tight">Analyzing your crop</h1>
            <p className="mt-1 text-sm text-muted-foreground">Running ResNet18 AI inference & CV severity models…</p>
          </div>

          {/* Stages */}
          <ol className="mx-auto mt-6 w-full max-w-sm space-y-2.5" aria-live="polite">
            {ANALYSIS_STAGES.map((label: any, i: number) => {
              const complete = i < stage
              const active = i === stage && !done
              return (
                <li
                  key={label}
                  className={cn(
                    'flex items-center gap-3 rounded-2xl border p-3.5 transition-colors',
                    complete && 'border-risk-low/30 bg-risk-low-soft',
                    active && 'border-primary bg-card',
                    !complete && !active && 'border-border bg-card opacity-60'
                  )}
                >
                  <span
                    className={cn(
                      'flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full',
                      complete && 'bg-risk-low text-risk-low-foreground',
                      active && 'bg-primary text-primary-foreground',
                      !complete && !active && 'bg-muted text-muted-foreground'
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
                      complete ? 'text-risk-low' : active ? 'text-foreground' : 'text-muted-foreground'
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
        </>
      )}
    </div>
  )
}

