'use client'

import React, { useState } from 'react'
import {
  Leaf,
  User,
  History,
  MessageSquare,
  LogOut,
  ScanLine,
  LayoutDashboard,
  ChevronDown,
  Layers,
  Bug,
  Building2,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/context/LanguageContext'
import { LanguageToggle } from '@/components-v0/cropguard/components/language-toggle'
import { cn } from '@/lib/utils'

interface AppHeaderProps {
  currentTab: 'dashboard' | 'analyze' | 'acre' | 'pest' | 'surveillance' | 'chat' | 'history'
  onNavigate: (tab: 'dashboard' | 'analyze' | 'acre' | 'pest' | 'surveillance' | 'chat' | 'history') => void
}

export function AppHeader({ currentTab, onNavigate }: AppHeaderProps) {
  const { user, logout } = useAuth()
  const { currentLang, t } = useLanguage()
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const TABS = [
    { key: 'dashboard' as const, label: currentLang === 'mr' ? 'डॅशबोर्ड' : currentLang === 'hi' ? 'डैशबोर्ड' : 'Dashboard', icon: LayoutDashboard },
    { key: 'analyze' as const, label: currentLang === 'mr' ? 'रोप डॉक्टर' : currentLang === 'hi' ? 'पौधा डॉक्टर' : 'Leaf Doctor', icon: ScanLine },
    { key: 'acre' as const, label: currentLang === 'mr' ? '🌾 एकर शेत' : currentLang === 'hi' ? '🌾 एकड़ खेत' : '🌾 Acre Scanner', icon: Layers },
    { key: 'pest' as const, label: currentLang === 'mr' ? '🪤 कीड सापळा' : currentLang === 'hi' ? '🪤 कीट ट्रैप' : '🪤 Pest Trap', icon: Bug },
    { key: 'surveillance' as const, label: currentLang === 'mr' ? '🏛️ राज्य केंद्र' : currentLang === 'hi' ? '🏛️ राज्य केंद्र' : '🏛️ State Hub', icon: Building2 },
    { key: 'chat' as const, label: currentLang === 'mr' ? 'कृषी सल्लागार' : currentLang === 'hi' ? 'कृषि सलाहकार' : 'Krishi Chat', icon: MessageSquare },
    { key: 'history' as const, label: currentLang === 'mr' ? 'इतिहास' : currentLang === 'hi' ? 'इतिहास' : 'History', icon: History },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-4 px-3 sm:px-4 py-2.5">
        {/* Logo */}
        <div
          onClick={() => onNavigate('dashboard')}
          className="flex cursor-pointer items-center gap-2 transition-opacity hover:opacity-90 shrink-0"
        >
          <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Leaf className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-foreground">
            CropGuard<span className="text-primary"> AI</span>
          </span>
        </div>

        {/* Center Desktop Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1 overflow-x-auto py-1" aria-label="Main Navigation">
          {TABS.map((tab) => {
            const Icon = tab.icon
            const active = currentTab === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onNavigate(tab.key)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1.5 text-xs font-bold transition-all whitespace-nowrap',
                  active
                    ? 'bg-primary text-primary-foreground shadow-sm scale-105'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            )
          })}
        </nav>

        {/* Right Actions: Language + User Menu */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <LanguageToggle />

          <div className="relative">
            <button
              type="button"
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/70 px-2.5 py-1.5 text-xs font-bold text-foreground transition-colors hover:bg-secondary"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-primary">
                <User className="h-3.5 w-3.5" />
              </span>
              <span className="hidden sm:inline-block max-w-[80px] truncate">{user?.name || 'Farmer'}</span>
              <ChevronDown className="h-3 w-3 text-muted-foreground" />
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-border glass p-2 shadow-2xl animate-fade-in z-50">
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
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs text-foreground hover:bg-secondary transition-colors font-medium"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5 text-primary" />
                    {currentLang === 'mr' ? 'डॅशबोर्ड' : currentLang === 'hi' ? 'डैशबोर्ड' : 'Dashboard'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false)
                      onNavigate('analyze')
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs text-foreground hover:bg-secondary transition-colors font-medium"
                  >
                    <ScanLine className="h-3.5 w-3.5 text-primary" />
                    {currentLang === 'mr' ? 'रोप डॉक्टर (पान स्कॅनर)' : currentLang === 'hi' ? 'पौधा डॉक्टर (पत्ती स्कैनर)' : 'Leaf Doctor Scanner'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false)
                      onNavigate('acre')
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs text-emerald-400 hover:bg-secondary transition-colors font-bold"
                  >
                    <Layers className="h-3.5 w-3.5 text-emerald-400" />
                    {currentLang === 'mr' ? '🌾 एकर शेत स्कॅनर' : currentLang === 'hi' ? '🌾 एकड़ खेत स्कैनर' : 'Acre Field Scanner'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false)
                      onNavigate('pest')
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs text-amber-400 hover:bg-secondary transition-colors font-bold"
                  >
                    <Bug className="h-3.5 w-3.5 text-amber-400" />
                    {currentLang === 'mr' ? '🪤 कीड सापळा काउण्टर (ETL)' : currentLang === 'hi' ? '🪤 कीट ट्रैप काउंटर (ETL)' : 'Pest Trap Counter (ETL)'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false)
                      onNavigate('surveillance')
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs text-blue-400 hover:bg-secondary transition-colors font-bold"
                  >
                    <Building2 className="h-3.5 w-3.5 text-blue-400" />
                    {currentLang === 'mr' ? '🏛️ महाराष्ट्र राज्य सर्व्हेक्षण केंद्र' : currentLang === 'hi' ? '🏛️ महाराष्ट्र राज्य निगरानी केंद्र' : 'Maharashtra Surveillance Hub'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false)
                      onNavigate('chat')
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs text-foreground hover:bg-secondary transition-colors font-medium"
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-primary" />
                    {currentLang === 'mr' ? 'कृषी AI सल्लागार' : currentLang === 'hi' ? 'कृषि AI सलाहकार' : 'AI Agronomist Chat'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false)
                      onNavigate('history')
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs text-foreground hover:bg-secondary transition-colors font-medium"
                  >
                    <History className="h-3.5 w-3.5 text-primary" />
                    {currentLang === 'mr' ? 'तपासणी इतिहास' : currentLang === 'hi' ? 'जांच इतिहास' : 'Scan History'}
                  </button>
                </div>

                <div className="border-t border-border/40 pt-1 mt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false)
                      logout()
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs text-destructive hover:bg-destructive/10 transition-colors font-semibold"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    {currentLang === 'mr' ? 'साइन आउट' : currentLang === 'hi' ? 'साइन आउट' : 'Sign Out'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Horizontal Navigation Bar */}
      <div className="lg:hidden border-t border-border/40 px-2 py-1.5 overflow-x-auto flex items-center gap-1.5 scrollbar-none">
        {TABS.map((tab) => {
          const Icon = tab.icon
          const active = currentTab === tab.key
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onNavigate(tab.key)}
              className={cn(
                'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition-all whitespace-nowrap shrink-0',
                active
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-secondary/40 text-muted-foreground hover:text-foreground'
              )}
            >
              <Icon className="h-3 w-3" />
              {tab.label}
            </button>
          )
        })}
      </div>
    </header>
  )
}
