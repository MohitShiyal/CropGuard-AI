'use client'

import { ScanLine, Gauge, ListChecks, Languages, WifiOff, History } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/context/LanguageContext'

export function Features() {
  const { t } = useLanguage()

  const FEATURES = [
    {
      icon: ScanLine,
      title: t('feat1Title'),
      body: t('feat1Body'),
      span: 'md:col-span-2',
    },
    {
      icon: Gauge,
      title: t('feat2Title'),
      body: t('feat2Body'),
    },
    {
      icon: ListChecks,
      title: t('feat3Title'),
      body: t('feat3Body'),
    },
    {
      icon: WifiOff,
      title: t('feat4Title'),
      body: t('feat4Body'),
      span: 'md:col-span-2',
    },
    {
      icon: Languages,
      title: t('feat5Title'),
      body: t('feat5Body'),
    },
    {
      icon: History,
      title: t('feat6Title'),
      body: t('feat6Body'),
    },
  ]

  return (
    <section id="features" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            {t('whyCropGuard')}
          </span>
          <h2 className="mt-4 text-balance font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            {t('featuresHeading')}
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            {t('featuresSub')}
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body, span }) => (
            <div
              key={title}
              className={cn(
                'group relative overflow-hidden rounded-3xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/50',
                span,
              )}
            >
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-2xl opacity-0 transition-opacity group-hover:opacity-100"
              />
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
