'use client'

import React, { useState, useEffect } from 'react'
import { LanguageProvider } from './context/LanguageContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import { AuthPage } from './components/auth/AuthPage'
import { AppHeader } from './components/layout/AppHeader'
import { DashboardView } from './components/dashboard/DashboardView'
import { ScannerView } from './components/scanner/ScannerView'
import { AcreFieldScanner } from './components/field/AcreFieldScanner'
import { PestTrapScanner } from './components/pest/PestTrapScanner'
import { StateOfficialDashboard } from './components/surveillance/StateOfficialDashboard'
import { ChatView } from './components/chat/ChatView'
import { HistoryPageView } from './components/history/HistoryPageView'
import { Loader2 } from 'lucide-react'

export type AuthenticatedTab = 'dashboard' | 'analyze' | 'acre' | 'pest' | 'surveillance' | 'chat' | 'history'

function MainApp() {
  const { isAuthenticated, isLoading } = useAuth()
  const [currentTab, setCurrentTab] = useState<AuthenticatedTab>('dashboard')
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login')

  // URL Path Synchronization & Browser Route Guard
  useEffect(() => {
    const handleLocation = () => {
      const path = window.location.pathname.toLowerCase()
      if (path === '/signup') {
        setAuthMode('signup')
      } else if (path === '/login') {
        setAuthMode('login')
      } else if (path === '/analyze') {
        setCurrentTab('analyze')
      } else if (path === '/acre') {
        setCurrentTab('acre')
      } else if (path === '/pest' || path === '/trap') {
        setCurrentTab('pest')
      } else if (path === '/surveillance' || path === '/state' || path === '/kvk') {
        setCurrentTab('surveillance')
      } else if (path === '/chat') {
        setCurrentTab('chat')
      } else if (path === '/history') {
        setCurrentTab('history')
      } else {
        setCurrentTab('dashboard')
      }
    }

    handleLocation()
    window.addEventListener('popstate', handleLocation)
    return () => window.removeEventListener('popstate', handleLocation)
  }, [])

  const navigateTab = (tab: AuthenticatedTab) => {
    setCurrentTab(tab)
    const path = tab === 'dashboard' ? '/dashboard' : `/${tab}`
    window.history.pushState({}, '', path)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Loading State
  if (isLoading) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-background text-primary">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-10 w-10 animate-spin" />
          <p className="font-display text-sm font-semibold tracking-wide text-muted-foreground">
            Initializing CropGuard AI...
          </p>
        </div>
      </div>
    )
  }

  // ROUTE GUARD: If NOT Authenticated -> Show ONLY AuthPage
  if (!isAuthenticated) {
    return (
      <AuthPage
        initialMode={authMode}
        onAuthSuccess={() => {
          navigateTab('dashboard')
        }}
      />
    )
  }

  // Authenticated Application Experience
  return (
    <div className="min-h-screen w-full bg-background text-foreground selection:bg-primary/25">
      <AppHeader currentTab={currentTab} onNavigate={navigateTab} />
      <main className="pb-16">
        {currentTab === 'dashboard' && <DashboardView onNavigate={navigateTab} />}
        {currentTab === 'analyze' && <ScannerView onNavigate={navigateTab} />}
        {currentTab === 'acre' && <AcreFieldScanner onNavigate={navigateTab} />}
        {currentTab === 'pest' && <PestTrapScanner onNavigate={navigateTab} />}
        {currentTab === 'surveillance' && <StateOfficialDashboard onNavigate={navigateTab} />}
        {currentTab === 'chat' && <ChatView onNavigate={navigateTab} />}
        {currentTab === 'history' && <HistoryPageView onNavigate={navigateTab} />}
      </main>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <MainApp />
      </LanguageProvider>
    </AuthProvider>
  )
}
