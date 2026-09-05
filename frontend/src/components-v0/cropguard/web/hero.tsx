'use client'

import { Sparkles, ScanLine, ShieldCheck, Activity } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

interface HeroProps {
  onOpenScanner?: () => void
}

export function Hero({ onOpenScanner }: HeroProps) {
  const { t } = useLanguage()

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute left-1/2 top-[-10%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/25 blur-[120px] animate-pulse-glow" />
        <div className="absolute right-[8%] top-[30%] h-72 w-72 rounded-full bg-accent/20 blur-[110px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-border glass px-3.5 py-1.5 text-xs font-semibold text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            {t('landingHeroBadge')}
          </span>

          <h1 className="mt-6 text-pretty font-display text-5xl font-extrabold leading-[1.02] tracking-tight md:text-6xl lg:text-7xl">
            {t('landingHeroTitle1')}{' '}
            <span className="text-gradient">{t('landingHeroTitle2')}</span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {t('landingHeroSub')}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#scanner"
              onClick={(e) => {
                if (onOpenScanner) {
                  e.preventDefault()
                  onOpenScanner()
                }
              }}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95 glow-primary"
            >
              <ScanLine className="h-5 w-5" aria-hidden="true" />
              {t('tryLiveScanner')}
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-full border border-border glass px-6 py-3.5 text-base font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              {t('seeHowItWorks')}
            </a>
          </div>

          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
            {[
              { icon: Activity, v: '40+', l: t('statDiseases') },
              { icon: ShieldCheck, v: '94%', l: t('statAccuracy') },
              { icon: ScanLine, v: '3s', l: t('statSpeed') },
            ].map(({ icon: Icon, v, l }) => (
              <div key={l} className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <dt className="font-display text-2xl font-bold leading-none">{v}</dt>
                  <dd className="mt-1 text-xs text-muted-foreground">{l}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative animate-fade-up [animation-delay:120ms]">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-border glow-primary">
            <img
              src="/images/hero-field.png"
              alt="Sunlit farm field being analyzed by CropGuard AI"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-primary/40 to-transparent animate-scan" />

            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-border glass p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Detected</p>
                  <p className="font-display text-lg font-bold">Tomato · Early Blight</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-risk-high-soft px-3 py-1.5 text-sm font-semibold text-risk-high">
                  High · 3/4
                </span>
              </div>
              <div className="mt-3 flex items-center gap-1.5">
                <span className="h-2 flex-1 rounded-full bg-risk-low" />
                <span className="h-2 flex-1 rounded-full bg-risk-moderate" />
                <span className="h-2 flex-1 rounded-full bg-risk-high" />
                <span className="h-2 flex-1 rounded-full bg-muted" />
              </div>
            </div>
          </div>

          <div className="absolute -left-4 top-10 hidden rounded-2xl border border-border glass p-3.5 animate-float sm:block">
            <p className="text-xs text-muted-foreground">{t('aiConfidence')}</p>
            <p className="font-display text-2xl font-bold text-primary">94%</p>
          </div>
          <div className="absolute -right-3 top-1/2 hidden rounded-2xl border border-border glass p-3.5 animate-float-slow md:block">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              <p className="text-sm font-semibold">{t('treatmentReady')}</p>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{t('treatmentSteps')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
