'use client'

import { useEffect, useState } from 'react'
import { Leaf, User, History, MessageSquare, LogOut, LogIn, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/context/LanguageContext'
import { useAuth } from '@/context/AuthContext'
import { LanguageToggle } from '../components/language-toggle'

interface SiteNavProps {
  onOpenAuth?: () => void
  onOpenHistory?: () => void
  onOpenChat?: () => void
}

export function SiteNav({ onOpenAuth, onOpenHistory, onOpenChat }: SiteNavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { t } = useLanguage()
  const { user, isAuthenticated, logout } = useAuth()

  const LINKS = [
    { href: '#scanner', label: t('navLiveDemo', 'Live Demo') },
    { href: '#features', label: t('navFeatures', 'Features') },
    { href: '#how', label: t('navHowItWorks', 'How it works') },
    { href: '#risk', label: t('navRiskGuide', 'Risk Guide') },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300',
        scrolled ? 'py-2' : 'py-4',
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4">
        <div
          className={cn(
            'flex w-full items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-all duration-300',
            scrolled ? 'glass border-border glow-primary' : 'border-border/40 bg-card/60 backdrop-blur-md',
          )}
        >
          {/* Logo */}
          <a href="#top" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <Leaf className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight text-foreground">
              CropGuard<span className="text-primary"> AI</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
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
            {onOpenChat && (
              <button
                type="button"
                onClick={onOpenChat}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <MessageSquare className="h-4 w-4 text-primary" />
                {t('navChat', 'AI Assistant')}
              </button>
            )}
            {isAuthenticated && onOpenHistory && (
              <button
                type="button"
                onClick={onOpenHistory}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <History className="h-4 w-4 text-primary" />
                {t('navHistory', 'History')}
              </button>
            )}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2">
            <LanguageToggle />

            {/* Auth Button or User Menu */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/70 px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-primary">
                    <User className="h-3.5 w-3.5" />
                  </span>
                  <span className="hidden sm:inline-block max-w-[90px] truncate">{user?.name}</span>
                  <ChevronDown className="h-3 w-3 text-muted-foreground" />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-border glass p-1.5 shadow-xl animate-fade-in z-50">
                    <div className="px-3 py-2 border-b border-border/40">
                      <p className="text-xs font-bold text-foreground truncate">{user?.name}</p>
                      <p className="text-[10px] text-muted-foreground truncate">{user?.email}</p>
                    </div>

                    {onOpenHistory && (
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false)
                          onOpenHistory()
                        }}
                        className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs text-foreground hover:bg-secondary transition-colors"
                      >
                        <History className="h-3.5 w-3.5 text-primary" />
                        {t('navHistory', 'Scan History')}
                      </button>
                    )}

                    {onOpenChat && (
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false)
                          onOpenChat()
                        }}
                        className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs text-foreground hover:bg-secondary transition-colors"
                      >
                        <MessageSquare className="h-3.5 w-3.5 text-primary" />
                        {t('navChat', 'AI Assistant')}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false)
                        logout()
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs text-destructive hover:bg-destructive/10 transition-colors"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      {t('authSignOut', 'Sign Out')}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              onOpenAuth && (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  {t('authSignInBtn', 'Sign In')}
                </button>
              )
            )}

            <a
              href="#scanner"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs sm:text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:scale-[1.03] active:scale-95"
            >
              {t('scanACropBtn', 'Scan a crop')}
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
