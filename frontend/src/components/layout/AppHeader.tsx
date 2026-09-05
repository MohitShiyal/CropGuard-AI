'use client'

import React, { useState } from 'react'
import { Leaf, User, History, MessageSquare, LogOut, ScanLine, LayoutDashboard, ChevronDown } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/context/LanguageContext'
import { LanguageToggle } from '@/components-v0/cropguard/components/language-toggle'
import { cn } from '@/lib/utils'

interface AppHeaderProps {
  currentTab: 'dashboard' | 'analyze' | 'chat' | 'history'
  onNavigate: (tab: 'dashboard' | 'analyze' | 'chat' | 'history') => void
}

export function AppHeader({ currentTab, onNavigate }: AppHeaderProps) {
  const { user, logout } = useAuth()
  const { t } = useLanguage()
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const TABS = [
    { key: 'dashboard' as const, label: 'Dashboard', icon: LayoutDashboard },
    { key: 'analyze' as const, label: 'Crop Analysis', icon: ScanLine },
    { key: 'chat' as const, label: 'AI Krishi Chat', icon: MessageSquare },
    { key: 'history' as const, label: 'Scan History', icon: History },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        {/* Logo */}
        <div
          onClick={() => onNavigate('dashboard')}
          className="flex cursor-pointer items-center gap-2.5 transition-opacity hover:opacity-90"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-foreground">
            CropGuard<span className="text-primary"> AI</span>
          </span>
        </div>

        {/* Center Desktop Navigation Tabs */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main Navigation">
          {TABS.map((tab) => {
            const Icon = tab.icon
            const active = currentTab === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onNavigate(tab.key)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all',
                  active
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                )}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            )
          })}
        </nav>

        {/* Right Actions: Language + User Menu */}
        <div className="flex items-center gap-3">
          <LanguageToggle />

          <div className="relative">
            <button
              type="button"
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/70 px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-primary">
                <User className="h-3.5 w-3.5" />
              </span>
              <span className="hidden sm:inline-block max-w-[100px] truncate">{user?.name || 'Farmer'}</span>
              <ChevronDown className="h-3 w-3 text-muted-foreground" />
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded-2xl border border-border glass p-2 shadow-2xl animate-fade-in z-50">
                <div className="border-b border-border/40 px-3 py-2">
                  <p className="text-xs font-bold text-foreground truncate">{user?.name}</p>
                  <p className="text-[11px] text-muted-foreground truncate">{user?.email}</p>
                </div>

                <div className="py-1 space-y-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false)
                      onNavigate('dashboard')
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs text-foreground hover:bg-secondary transition-colors"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5 text-primary" />
                    Dashboard
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false)
                      onNavigate('analyze')
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs text-foreground hover:bg-secondary transition-colors"
                  >
                    <ScanLine className="h-3.5 w-3.5 text-primary" />
                    Crop Analysis
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false)
                      onNavigate('chat')
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs text-foreground hover:bg-secondary transition-colors"
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-primary" />
                    AI Krishi Chat
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false)
                      onNavigate('history')
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs text-foreground hover:bg-secondary transition-colors"
                  >
                    <History className="h-3.5 w-3.5 text-primary" />
                    Scan History
                  </button>
                </div>

                <div className="border-t border-border/40 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false)
                      logout()
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-destructive hover:bg-destructive/10 transition-colors"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
