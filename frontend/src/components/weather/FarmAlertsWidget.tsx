'use client'

import React from 'react'
import {
  AlertTriangle,
  ShieldAlert,
  ShieldCheck,
  CheckCircle,
  XCircle,
  MessageSquare,
  Sparkles,
  ArrowRight,
  Info,
} from 'lucide-react'
import type { WeatherAlertItem } from '@/types/prediction'

interface FarmAlertsWidgetProps {
  alerts: WeatherAlertItem[]
  onMarkRead: (id: string) => void
  onDismiss: (id: string) => void
  onConsultAI: (promptText: string) => void
}

export function FarmAlertsWidget({
  alerts,
  onMarkRead,
  onDismiss,
  onConsultAI,
}: FarmAlertsWidgetProps) {
  if (!alerts || alerts.length === 0) return null

  const getAlertBadge = (sev: string) => {
    switch (sev) {
      case 'high':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-destructive/15 border border-destructive/30 px-2.5 py-0.5 text-xs font-bold text-destructive">
            <ShieldAlert className="h-3.5 w-3.5" />
            HIGH PRIORITY
          </span>
        )
      case 'important':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-xs font-bold text-amber-500">
            <AlertTriangle className="h-3.5 w-3.5" />
            IMPORTANT
          </span>
        )
      case 'advisory':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/15 border border-blue-500/30 px-2.5 py-0.5 text-xs font-bold text-blue-400">
            <Info className="h-3.5 w-3.5" />
            ADVISORY
          </span>
        )
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 border border-primary/30 px-2.5 py-0.5 text-xs font-bold text-primary">
            <ShieldCheck className="h-3.5 w-3.5" />
            NORMAL
          </span>
        )
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-destructive/15 text-destructive">
          <AlertTriangle className="h-4 w-4" />
        </span>
        <h3 className="font-display text-lg font-bold text-foreground">
          🌦️ Farm Weather & Crop Protection Alerts
        </h3>
      </div>

      <div className="grid gap-4">
        {alerts.map((a) => (
          <div
            key={a.id}
            className={`rounded-3xl border p-5 sm:p-6 transition-all ${
              a.severity === 'high'
                ? 'border-destructive/40 bg-destructive/5'
                : a.severity === 'important'
                ? 'border-amber-500/40 bg-amber-500/5'
                : 'border-border glass'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
              <div>
                {getAlertBadge(a.severity)}
                <h4 className="mt-2 font-display text-lg font-bold text-foreground">
                  {a.title}
                </h4>
                {a.weatherEvent && (
                  <p className="text-xs font-semibold text-primary mt-0.5">
                    {a.weatherEvent}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onConsultAI(`Alert: "${a.title}". Iske liye mere khet me kya precautions lene chahiye?`)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 border border-primary/30 px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/25 transition-colors"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  Ask AI
                </button>
                <button
                  type="button"
                  onClick={() => onDismiss(a.id)}
                  className="rounded-full border border-border/60 bg-secondary px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
                >
                  Dismiss
                </button>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-foreground leading-relaxed mb-3">
              {a.description}
            </p>

            <div className="rounded-2xl border border-border/60 bg-secondary/50 p-4">
              <h5 className="text-xs font-bold uppercase tracking-wider text-primary mb-1.5">
                Recommended Action Plan:
              </h5>
              <div className="text-xs text-foreground leading-relaxed whitespace-pre-line">
                {a.recommendation}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
