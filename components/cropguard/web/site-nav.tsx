'use client'

import { useEffect, useState } from 'react'
import { Leaf } from 'lucide-react'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '#scanner', label: 'Live Demo' },
  { href: '#features', label: 'Features' },
  { href: '#how', label: 'How it works' },
  { href: '#risk', label: 'Risk Guide' },
]

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'py-2' : 'py-4',
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4">
        <div
          className={cn(
            'flex w-full items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-all duration-300',
            scrolled ? 'glass border-border glow-primary' : 'border-transparent',
          )}
        >
          <a href="#top" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Leaf className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight">
              CropGuard<span className="text-primary"> AI</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="#scanner"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95"
          >
            Scan a crop
          </a>
        </div>
      </div>
    </header>
  )
}
