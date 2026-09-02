'use client'

import { Home, Camera, History, ShieldAlert } from 'lucide-react'
import type { View } from './cropguard-app'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/context/LanguageContext'

export function BottomNav({
  active,
  onNavigate,
}: {
  active: View
  onNavigate: (view: View) => void
}) {
  const { t } = useLanguage()

  const NAV_ITEMS: { view: View; label: string; icon: typeof Home }[] = [
    { view: 'home', label: t('navHome'), icon: Home },
    { view: 'scan', label: t('navScan'), icon: Camera },
    { view: 'history', label: t('navHistory'), icon: History },
    { view: 'risk', label: t('navRiskGuide'), icon: ShieldAlert },
  ]

  return (
    <nav
      aria-label="Bottom Navigation"
      className="fixed inset-x-0 bottom-0 z-30 mx-auto w-full max-w-md border-t border-border/80 bg-card/95 px-4 py-2 backdrop-blur-lg"
    >
      <ul className="flex items-center justify-around">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isSelected = active === item.view
          return (
            <li key={item.view} className="flex-1">
              <button
                type="button"
                onClick={() => onNavigate(item.view)}
                aria-current={isSelected ? 'page' : undefined}
                className={cn(
                  'flex w-full flex-col items-center gap-1 rounded-2xl py-1.5 transition-colors',
                  isSelected ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <Icon className={cn('h-5 w-5 transition-transform', isSelected && 'scale-110')} aria-hidden="true" />
                <span className={cn('text-[11px] font-medium leading-none', isSelected && 'font-bold')}>
                  {item.label}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
