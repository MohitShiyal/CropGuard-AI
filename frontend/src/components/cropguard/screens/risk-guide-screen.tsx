'use client'

import { RISK, type RiskLevel } from '@/lib/cropguard-data'
import { ScreenHeader } from '../screen-header'
import { useLanguage } from '@/context/LanguageContext'
import { LanguageToggle } from '../components/language-toggle'

export function RiskGuideScreen({ onBack }: { onBack: () => void }) {
  const { t } = useLanguage()

  const GUIDE: Record<
    RiskLevel,
    { labelKey: string; meaningKey: string }
  > = {
    low: {
      labelKey: 'riskLow',
      meaningKey: 'riskLowDesc',
    },
    moderate: {
      labelKey: 'riskModerate',
      meaningKey: 'riskModerateDesc',
    },
    high: {
      labelKey: 'riskHigh',
      meaningKey: 'riskHighDesc',
    },
    critical: {
      labelKey: 'riskCritical',
      meaningKey: 'riskCriticalDesc',
    },
  }

  const ORDER: RiskLevel[] = ['low', 'moderate', 'high', 'critical']

  return (
    <div className="pb-6">
      <div className="flex items-center justify-between pr-4">
        <div className="flex-1">
          <ScreenHeader
            title={t('riskGuideTitle')}
            subtitle={t('riskGuideSubtitle')}
            onBack={onBack}
          />
        </div>
        <div className="mt-3">
          <LanguageToggle />
        </div>
      </div>

      <div className="px-5 pt-4">
        <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
          {t('howWeScoreRiskDesc')}
        </p>

        <div className="mt-4 space-y-3">
          {ORDER.map((level) => {
            const r = RISK[level]
            const Icon = r.icon
            const g = GUIDE[level]
            return (
              <section key={level} className="overflow-hidden rounded-3xl border border-border bg-card">
                <div className={`flex items-center gap-3 px-4 py-3.5 ${r.solid}`}>
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-background/25">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-extrabold leading-none">{t(g.labelKey)}</p>
                    <p className="mt-1 text-xs font-medium opacity-85">Level {r.symbol}</p>
                  </div>
                </div>
                <div className="space-y-3 p-4">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {t('whatYouShouldDo')}
                    </span>
                    <span className="text-sm leading-relaxed text-foreground text-pretty">
                      {t(g.meaningKey)}
                    </span>
                  </div>
                </div>
              </section>
            )
          })}
        </div>
      </div>
    </div>
  )
}
