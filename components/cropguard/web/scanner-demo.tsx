'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ScanLine, RotateCcw, CheckCircle2, Loader2, Wand2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  DEMO_SAMPLES,
  RISK,
  ANALYSIS_STAGES,
  type DemoSample,
  type Scan,
} from '@/lib/cropguard-data'
import { RiskMeter } from '@/components/cropguard/risk-badge'

type Phase = 'idle' | 'analyzing' | 'result'

export function ScannerDemo() {
  const [selected, setSelected] = useState<DemoSample>(DEMO_SAMPLES[0])
  const [phase, setPhase] = useState<Phase>('idle')
  const [stage, setStage] = useState(0)
  const [result, setResult] = useState<Scan | null>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }
  useEffect(() => () => clearTimers(), [])

  const run = (sample: DemoSample) => {
    clearTimers()
    setSelected(sample)
    setResult(null)
    setStage(0)
    setPhase('analyzing')
    ANALYSIS_STAGES.forEach((_, i) => {
      timers.current.push(setTimeout(() => setStage(i), i * 700))
    })
    timers.current.push(
      setTimeout(() => {
        setResult(sample.scan)
        setPhase('result')
      }, ANALYSIS_STAGES.length * 700 + 300),
    )
  }

  const reset = () => {
    clearTimers()
    setPhase('idle')
    setResult(null)
    setStage(0)
  }

  const risk = result ? RISK[result.risk] : null
  const RiskIcon = risk?.icon

  return (
    <section id="scanner" className="relative scroll-mt-24 py-20 md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[10%] top-1/3 h-72 w-72 rounded-full bg-primary/15 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border glass px-3.5 py-1.5 text-xs font-semibold text-primary">
            <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
            Live interactive demo
          </span>
          <h2 className="mt-5 text-balance font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            Scan a leaf, right here
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Pick a sample crop and watch the AI work — no signup, no upload needed.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Preview panel */}
          <div className="relative overflow-hidden rounded-3xl border border-border glass p-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-border bg-secondary">
              <Image
                src={selected.image || '/placeholder.svg'}
                alt={selected.label}
                fill
                sizes="(max-width: 1024px) 90vw, 460px"
                className={cn(
                  'object-cover transition-all duration-500',
                  phase === 'analyzing' && 'scale-105 brightness-90',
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
                  {risk.label} · {risk.symbol}
                </div>
              )}
            </div>

            {/* Sample picker */}
            <div className="mt-4">
              <p className="mb-2 text-xs font-medium text-muted-foreground">Choose a sample</p>
              <div className="grid grid-cols-3 gap-3">
                {DEMO_SAMPLES.map((s) => (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => (phase === 'analyzing' ? null : run(s))}
                    disabled={phase === 'analyzing'}
                    aria-pressed={selected.key === s.key}
                    className={cn(
                      'group relative overflow-hidden rounded-xl border transition-all disabled:opacity-60',
                      selected.key === s.key
                        ? 'border-primary ring-2 ring-primary/40'
                        : 'border-border hover:border-primary/50',
                    )}
                  >
                    <span className="relative block aspect-square">
                      <Image
                        src={s.image || '/placeholder.svg'}
                        alt={s.label}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    </span>
                    <span className="block truncate px-2 py-1.5 text-center text-[11px] font-medium">
                      {s.label}
                    </span>
                  </button>
                ))}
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
                <h3 className="mt-5 font-display text-2xl font-bold">Ready when you are</h3>
                <p className="mt-2 max-w-sm text-muted-foreground">
                  Selected: <span className="font-semibold text-foreground">{selected.label}</span>.
                  Press analyze to run the detection model.
                </p>
                <button
                  type="button"
                  onClick={() => run(selected)}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95 glow-primary"
                >
                  <ScanLine className="h-5 w-5" aria-hidden="true" />
                  Analyze crop
                </button>
              </div>
            )}

            {phase === 'analyzing' && (
              <div className="flex flex-1 flex-col justify-center py-4">
                <div className="mb-6 flex items-center gap-3">
                  <Loader2 className="h-5 w-5 animate-spin text-primary" aria-hidden="true" />
                  <p className="font-display text-xl font-bold">Analyzing your crop…</p>
                </div>
                <ol className="space-y-3">
                  {ANALYSIS_STAGES.map((label, i) => {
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
                              : 'border-border/60 opacity-60',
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
                    <p className="text-sm text-muted-foreground">{result.crop}</p>
                    <h3 className="font-display text-2xl font-extrabold tracking-tight">
                      {result.disease}
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">AI confidence</p>
                    <p className="font-display text-2xl font-bold text-primary">
                      {result.confidence}%
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-border bg-secondary/50 p-4">
                  <RiskMeter level={result.risk} />
                  <p className="mt-3 text-sm text-muted-foreground">{risk.description}</p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-border bg-secondary/50 p-3">
                    <p className="text-xs text-muted-foreground">Severity</p>
                    <p className="mt-0.5 text-sm font-semibold">{result.severity}</p>
                  </div>
                  <div className="rounded-xl border border-border bg-secondary/50 p-3">
                    <p className="text-xs text-muted-foreground">Affected area</p>
                    <p className="mt-0.5 text-sm font-semibold">{result.affectedArea}%</p>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="mb-2 text-sm font-semibold">What to do now</p>
                  <ul className="space-y-2">
                    {result.actions.slice(0, 3).map((a) => (
                      <li key={a} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={reset}
                  className="mt-6 inline-flex items-center justify-center gap-2 self-start rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-secondary"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Scan another
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
