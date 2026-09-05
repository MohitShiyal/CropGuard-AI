'use client'

import { ScanLine } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

interface CtaBandProps {
  onOpenScanner?: () => void
}

export function CtaBand({ onOpenScanner }: CtaBandProps) {
  const { t } = useLanguage()

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-card p-10 text-center md:p-16 glow-primary">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-grid opacity-40" />
            <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/25 blur-[100px]" />
          </div>
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-balance font-display text-4xl font-extrabold tracking-tight md:text-5xl">
              {t('ctaHeading')}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-lg text-muted-foreground">
              {t('ctaSub')}
            </p>
            <a
              href="#scanner"
              onClick={(e) => {
                if (onOpenScanner) {
                  e.preventDefault()
                  onOpenScanner()
                }
              }}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95 glow-primary"
            >
              <ScanLine className="h-5 w-5" aria-hidden="true" />
              {t('launchScannerBtn')}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
