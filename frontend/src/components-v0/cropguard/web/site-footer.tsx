'use client'

import { Leaf } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

export function SiteFooter() {
  const { t } = useLanguage()

  const COLS = [
    { title: 'Product', links: [t('navLiveDemo'), t('navFeatures'), t('navHowItWorks'), t('navRiskGuide')] },
    { title: 'Crops', links: ['Tomato (टमाटर)', 'Potato (आलू)', 'Rice (चावल / धान)', 'Wheat (गेहूं)'] },
    { title: 'Project', links: ['Smart India Hackathon', 'Problem Statement #1736', 'Ministry of Agriculture', 'GitHub'] },
  ]

  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Leaf className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight">
                CropGuard<span className="text-primary"> AI</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t('footerDesc')}
            </p>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-foreground">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#top"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} {t('footerCopyright')}</p>
          <p>{t('footerTagline')}</p>
        </div>
      </div>
    </footer>
  )
}
