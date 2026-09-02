'use client'

import { Camera, CheckCircle2, ShieldCheck, Sparkles, Info } from 'lucide-react'
import { RISK, formatDateTime, type Scan } from '@/lib/cropguard-data'
import { RiskMeter } from '../risk-badge'
import { ScreenHeader } from '../screen-header'
import { useLanguage } from '@/context/LanguageContext'
import { LanguageToggle } from '../components/language-toggle'

export function ResultScreen({
  scan,
  onScanAnother,
  onViewRisk,
  onBack,
}: {
  scan: Scan
  onScanAnother: () => void
  onViewRisk: () => void
  onBack: () => void
}) {
  const { t } = useLanguage()
  const r = RISK[scan.risk]
  const RiskIcon = r.icon

  return (
    <div className="pb-6">
      <div className="flex items-center justify-between pr-4">
        <div className="flex-1">
          <ScreenHeader title={t('scanResultTitle')} subtitle={formatDateTime(scan.createdAt)} onBack={onBack} />
        </div>
        <div className="mt-3">
          <LanguageToggle />
        </div>
      </div>

      <div className="px-5 pt-4">
        {/* Crop preview + identity */}
        <div className="flex items-center gap-4 rounded-3xl border border-border bg-card p-3">
          <img
            src={scan.image || '/placeholder.svg'}
            alt={`The ${scan.crop} leaf you scanned`}
            width={96}
            height={96}
            className="h-20 w-20 flex-shrink-0 rounded-2xl object-cover"
          />
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{t('cropLabel')}</p>
            <p className="font-display text-lg font-bold leading-tight">{scan.crop}</p>
            <p className={`mt-0.5 flex items-center gap-1.5 text-sm font-semibold ${scan.healthy ? 'text-risk-low' : r.text}`}>
              {scan.healthy ? (
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Info className="h-4 w-4" aria-hidden="true" />
              )}
              {scan.disease}
            </p>
          </div>
        </div>

        {/* AI confidence */}
        <div className="mt-3 rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
              <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
              {t('aiConfidence')}
            </span>
            <span className="font-display text-sm font-bold">{scan.confidence}%</span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${scan.confidence}%` }}
              role="progressbar"
              aria-valuenow={scan.confidence}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="AI confidence"
            />
          </div>
        </div>

        {/* Prominent risk card */}
        <section className={`mt-3 overflow-hidden rounded-3xl ${r.solid}`}>
          <div className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide opacity-80">Risk level {r.symbol}</p>
                <p className="font-display text-2xl font-extrabold leading-tight">{r.label}</p>
              </div>
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-background/25">
                <RiskIcon className="h-6 w-6" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed opacity-90 text-pretty">{r.description}</p>
          </div>

          <div className="bg-background/15 px-5 py-4">
            <div className="grid grid-cols-3 gap-3 text-center">
              <Metric label={t('riskScore')} value={`${scan.riskScore}`} sub="of 100" />
              <Metric
                label={t('severityLabel')}
                value={
                  scan.affectedArea === 0
                    ? 'None'
                    : scan.affectedArea > 40
                    ? 'Severe'
                    : scan.affectedArea > 20
                    ? 'Moderate'
                    : 'Mild'
                }
              />
              <Metric label={t('affectedAreaLabel')} value={`${scan.affectedArea}%`} />
            </div>
          </div>
        </section>

        {/* Risk meter on a neutral surface for readability */}
        <div className="mt-3 rounded-2xl border border-border bg-card p-4">
          <p className="mb-3 text-sm font-medium text-muted-foreground">{scan.severity}</p>
          <RiskMeter level={scan.risk} />
        </div>

        {/* What you should do */}
        <section className="mt-5">
          <h2 className="font-display text-base font-bold tracking-tight">{t('whatYouShouldDo')}</h2>
          <ol className="mt-3 space-y-2">
            {scan.actions.map((action: any, i: number) => (
              <li key={i} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-3.5">
                <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <span className="text-sm leading-relaxed text-pretty">{action}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Prevention */}
        <section className="mt-5">
          <h2 className="font-display text-base font-bold tracking-tight">{t('preventionProtocols')}</h2>
          <ul className="mt-3 space-y-2">
            {scan.prevention.map((tip: any, i: number) => (
              <li key={i} className="flex items-start gap-3 rounded-2xl bg-risk-low-soft p-3.5">
                <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-risk-low" aria-hidden="true" />
                <span className="text-sm leading-relaxed text-foreground text-pretty">{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Actions */}
        <div className="mt-6 space-y-3">
          <button
            type="button"
            onClick={onScanAnother}
            className="flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-primary text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform active:scale-[0.98]"
          >
            <Camera className="h-5 w-5" aria-hidden="true" />
            {t('scanAnotherCropBtn')}
          </button>
          <button
            type="button"
            onClick={onViewRisk}
            className="min-h-12 w-full rounded-2xl border border-border bg-card text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            {t('understandRiskLevelsBtn')}
          </button>
        </div>
      </div>
    </div>
  )
}

function Metric({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div>
      <p className="font-display text-xl font-extrabold leading-none">
        {value}
        {sub && <span className="ml-0.5 text-xs font-semibold opacity-70">{sub}</span>}
      </p>
      <p className="mt-1 text-[11px] font-medium uppercase tracking-wide opacity-80">{label}</p>
    </div>
  )
}
