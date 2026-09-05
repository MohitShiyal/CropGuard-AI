'use client'

import { useState } from 'react'
import { MessageSquare, History } from 'lucide-react'
import { SiteNav } from './site-nav'
import { Hero } from './hero'
import { ScannerDemo } from './scanner-demo'
import { Features } from './features'
import { HowItWorks } from './how-it-works'
import { RiskGuide } from './risk-guide'
import { CtaBand } from './cta-band'
import { SiteFooter } from './site-footer'
import { AuthModal } from './auth-modal'
import { HistoryView } from './history-view'
import { ChatAssistant } from './chat-assistant'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/context/LanguageContext'

export function LandingPage() {
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const { isAuthenticated } = useAuth()
  const { t } = useLanguage()

  const handleOpenHistory = () => {
    if (!isAuthenticated) {
      setAuthModalOpen(true)
    } else {
      setHistoryOpen(true)
    }
  }

  const handleOpenChat = () => {
    setChatOpen(true)
  }

  return (
    <div className="relative min-h-dvh overflow-x-clip">
      <SiteNav
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenHistory={handleOpenHistory}
        onOpenChat={handleOpenChat}
      />

      <main>
        <Hero onOpenScanner={() => {
          document.getElementById('scanner')?.scrollIntoView({ behavior: 'smooth' })
        }} />
        <ScannerDemo
          onScanSaved={() => {
            if (isAuthenticated) {
              setHistoryOpen(true)
            }
          }}
        />
        <Features />
        <HowItWorks />
        <RiskGuide />
        <CtaBand onOpenScanner={() => {
          document.getElementById('scanner')?.scrollIntoView({ behavior: 'smooth' })
        }} />
      </main>

      <SiteFooter />

      {/* Floating Action Buttons for Quick Access to AI Chat & History */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col gap-3">
        <button
          type="button"
          onClick={handleOpenChat}
          className="flex h-13 w-13 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-2xl transition-transform hover:scale-110 active:scale-95 glow-primary"
          title="Open AI Agronomist Chat"
        >
          <MessageSquare className="h-6 w-6" />
        </button>
      </div>

      {/* Modals */}
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
      <HistoryView
        isOpen={historyOpen}
        onClose={() => setHistoryOpen(false)}
        onScanNew={() => {
          document.getElementById('scanner')?.scrollIntoView({ behavior: 'smooth' })
        }}
      />
      <ChatAssistant
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        onRequireAuth={() => {
          setChatOpen(false)
          setAuthModalOpen(true)
        }}
      />
    </div>
  )
}
