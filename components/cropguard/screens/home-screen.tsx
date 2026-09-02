'use client'

import Image from 'next/image'
import { Camera, ChevronRight, Leaf, ScanLine, Sprout } from 'lucide-react'
import { CROP_TIPS, RISK, formatDateTime, type Scan } from '@/lib/cropguard-data'
import { RiskBadge } from '../risk-badge'

export function HomeScreen({
  latest,
  recent,
  onScan,
  onOpenScan,
  onViewHistory,
  onViewRisk,
}: {
  latest: Scan | null
  recent: Scan[]
  onScan: () => void
  onOpenScan: (scan: Scan) => void
  onViewHistory: () => void
  onViewRisk: () => void
}) {
  return (
    <div className="pb-6">
      {/* Brand bar */}
      <header className="flex items-center gap-2.5 px-5 pt-6">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Sprout className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <p className="font-display text-base font-extrabold leading-none tracking-tight">CropGuard AI</p>
          <p className="text-xs text-muted-foreground">Your AI Crop Health Assistant</p>
        </div>
      </header>

      {/* Hero */}
      <section className="px-5 pt-5">
        <div className="relative overflow-hidden rounded-3xl">
          <Image
            src="/images/hero-field.png"
            alt="A healthy green crop field in warm sunlight"
            width={720}
            height={480}
            priority
            className="h-56 w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5">
            <h1 className="font-display text-2xl font-extrabold leading-tight text-balance text-primary-foreground">
              Protect Your Crops Before It&apos;s Too Late
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-primary-foreground/85 text-pretty">
              Take a photo of a leaf. Our AI checks for disease and pests, then tells you exactly what to do.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onScan}
          className="mt-4 flex min-h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-primary text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform active:scale-[0.98]"
        >
          <Camera className="h-5 w-5" aria-hidden="true" />
          Scan Your Crop
        </button>
      </section>

      {/* How it works */}
      <section className="mt-6 px-5">
        <div className="grid grid-cols-3 gap-2">
          {[
            { icon: Camera, label: 'Take a photo' },
            { icon: ScanLine, label: 'AI checks it' },
            { icon: Leaf, label: 'Get advice' },
          ].map((step, i) => {
            const Icon = step.icon
            return (
              <div
                key={step.label}
                className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card px-2 py-3.5 text-center"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span className="text-xs font-medium leading-tight text-muted-foreground">
                  <span className="mb-0.5 block font-semibold text-foreground">Step {i + 1}</span>
                  {step.label}
                </span>
              </div>
            )
          })}
        </div>
      </section>

      {/* Latest health */}
      {latest && (
        <section className="mt-6 px-5">
          <SectionTitle title="Latest crop health" />
          <button
            type="button"
            onClick={() => onOpenScan(latest)}
            className="mt-3 flex w-full items-center gap-3.5 rounded-2xl border border-border bg-card p-3 text-left transition-colors hover:bg-secondary"
          >
            <Image
              src={latest.image || '/placeholder.svg'}
              alt={`${latest.crop} leaf you scanned`}
              width={80}
              height={80}
              className="h-16 w-16 flex-shrink-0 rounded-xl object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">
                {latest.crop} · {latest.disease}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {formatDateTime(latest.createdAt)} · {latest.confidence}% confident
              </p>
              <div className="mt-2">
                <RiskBadge level={latest.risk} size="sm" />
              </div>
            </div>
            <ChevronRight className="h-5 w-5 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
          </button>
        </section>
      )}

      {/* Recent scans */}
      {recent.length > 0 && (
        <section className="mt-6 px-5">
          <SectionTitle title="Recent scans" actionLabel="See all" onAction={onViewHistory} />
          <ul className="mt-3 space-y-2">
            {recent.map((scan) => {
              const r = RISK[scan.risk]
              return (
                <li key={scan.id}>
                  <button
                    type="button"
                    onClick={() => onOpenScan(scan)}
                    className="flex w-full items-center gap-3 rounded-2xl border border-border bg-card p-2.5 text-left transition-colors hover:bg-secondary"
                  >
                    <Image
                      src={scan.image || '/placeholder.svg'}
                      alt={`${scan.crop} leaf`}
                      width={52}
                      height={52}
                      className="h-12 w-12 flex-shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {scan.crop} · {scan.disease}
                      </p>
                      <p className="text-xs text-muted-foreground">{formatDateTime(scan.createdAt)}</p>
                    </div>
                    <span className={`flex items-center gap-1.5 text-xs font-semibold ${r.text}`}>
                      <span className={`h-2 w-2 rounded-full ${r.dot}`} aria-hidden="true" />
                      {r.label.replace(' Risk', '')}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      {/* Crop tips */}
      <section className="mt-6 px-5">
        <SectionTitle title="Crop care tips" actionLabel="Risk guide" onAction={onViewRisk} />
        <ul className="mt-3 space-y-2">
          {CROP_TIPS.map((tip) => {
            const Icon = tip.icon
            return (
              <li
                key={tip.title}
                className="flex items-start gap-3 rounded-2xl border border-border bg-card p-3.5"
              >
                <span className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-risk-low-soft text-risk-low">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold">{tip.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground text-pretty">{tip.body}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}

function SectionTitle({
  title,
  actionLabel,
  onAction,
}: {
  title: string
  actionLabel?: string
  onAction?: () => void
}) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="font-display text-base font-bold tracking-tight">{title}</h2>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="text-xs font-semibold text-primary transition-opacity hover:opacity-80"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
