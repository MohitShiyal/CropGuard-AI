'use client'

import { Home, History, ShieldQuestion, Camera } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { View } from './cropguard-app'

const ITEMS: { view: View; label: string; icon: typeof Home }[] = [
  { view: 'home', label: 'Home', icon: Home },
  { view: 'history', label: 'History', icon: History },
  { view: 'risk', label: 'Risk', icon: ShieldQuestion },
]

export function BottomNav({
  active,
  onNavigate,
}: {
  active: View
  onNavigate: (view: View) => void
}) {
  const left = ITEMS[0]
  const right = ITEMS.slice(1)

  return (
    <nav
      aria-label="Primary"
      className="sticky bottom-0 z-30 border-t border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 items-end px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2">
        <NavButton item={left} active={active === left.view} onNavigate={onNavigate} />

        {/* Prominent Scan action */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate('scan')}
            aria-label="Scan your crop"
            aria-current={active === 'scan' || active === 'analysis' || active === 'result' ? 'page' : undefined}
            className={cn(
              'flex h-16 w-16 -translate-y-4 flex-col items-center justify-center gap-0.5 rounded-full',
              'bg-primary text-primary-foreground shadow-lg shadow-primary/30 ring-4 ring-background',
              'transition-transform active:scale-95',
            )}
          >
            <Camera className="h-6 w-6" aria-hidden="true" />
            <span className="text-[10px] font-semibold">Scan</span>
          </button>
        </div>

        {right.map((item) => (
          <NavButton
            key={item.view}
            item={item}
            active={active === item.view}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </nav>
  )
}

function NavButton({
  item,
  active,
  onNavigate,
}: {
  item: { view: View; label: string; icon: typeof Home }
  active: boolean
  onNavigate: (view: View) => void
}) {
  const Icon = item.icon
  return (
    <button
      type="button"
      onClick={() => onNavigate(item.view)}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'flex min-h-11 flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-xs font-medium transition-colors',
        active ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
      )}
    >
      <Icon className="h-5 w-5" aria-hidden="true" strokeWidth={active ? 2.4 : 2} />
      {item.label}
    </button>
  )
}
