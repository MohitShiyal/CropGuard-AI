'use client'

import React, { useState, useEffect } from 'react'
import {
  ScanLine,
  MessageSquare,
  History,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  Leaf,
  ArrowRight,
  Loader2,
  Calendar,
  CloudSun,
  MapPin,
  Settings,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/context/LanguageContext'
import { historyApi, chatApi, weatherApi } from '@/services/api'
import type { HistoryItem, ConversationItem, WeatherData, WeatherAlertItem, UserProfile } from '@/types/prediction'
import { translateCropName, translateDiseaseName } from '@/lib/translations'
import { WeatherWidget } from '@/components/weather/WeatherWidget'
import { FarmAlertsWidget } from '@/components/weather/FarmAlertsWidget'
import { LocationOnboardingModal } from '@/components/weather/LocationOnboardingModal'

interface DashboardViewProps {
  onNavigate: (tab: 'dashboard' | 'analyze' | 'chat' | 'history') => void
  onOpenChatWithPrompt?: (prompt: string) => void
}

export function DashboardView({ onNavigate, onOpenChatWithPrompt }: DashboardViewProps) {
  const { user, setUser } = useAuth()
  const { currentLang } = useLanguage()

  const [recentScans, setRecentScans] = useState<HistoryItem[]>([])
  const [recentChats, setRecentChats] = useState<ConversationItem[]>([])
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null)
  const [alerts, setAlerts] = useState<WeatherAlertItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingWeather, setIsLoadingWeather] = useState(false)
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false)

  const fetchDashboardData = async () => {
    try {
      const [scansRes, chatsRes, weatherRes, alertsRes] = await Promise.all([
        historyApi.getHistory(undefined, 4, 0).catch(() => ({ total: 0, items: [] })),
        chatApi.getConversations().catch(() => []),
        weatherApi.getCurrentWeather(user?.latitude, user?.longitude, user?.location_name).catch(() => null),
        weatherApi.getAlerts().catch(() => []),
      ])

      setRecentScans(scansRes.items || [])
      setRecentChats(chatsRes.slice(0, 3) || [])
      if (weatherRes) {
        setWeatherData(weatherRes.weather)
        if (alertsRes && alertsRes.length > 0) {
          setAlerts(alertsRes)
        } else if (weatherRes.alerts) {
          setAlerts(weatherRes.alerts)
        }
      }
    } catch (err) {
      console.error('Failed to load dashboard data:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const refreshWeatherOnly = async () => {
    setIsLoadingWeather(true)
    try {
      const weatherRes = await weatherApi.getCurrentWeather(user?.latitude, user?.longitude, user?.location_name)
      if (weatherRes) {
        setWeatherData(weatherRes.weather)
        const alertsRes = await weatherApi.getAlerts().catch(() => weatherRes.alerts || [])
        setAlerts(alertsRes)
      }
    } catch (err) {
      console.error('Failed to refresh weather:', err)
    } finally {
      setIsLoadingWeather(false)
    }
  }

  useEffect(() => {
    fetchDashboardData()
  }, [user?.location_name, user?.main_crop])

  const handleMarkAlertRead = async (alertId: string) => {
    try {
      await weatherApi.markAlertRead(alertId)
      setAlerts((prev) => prev.map((a) => (a.id === alertId ? { ...a, isRead: true } : a)))
    } catch (err) {
      console.error(err)
    }
  }

  const handleDismissAlert = async (alertId: string) => {
    try {
      await weatherApi.dismissAlert(alertId)
      setAlerts((prev) => prev.filter((a) => a.id !== alertId))
    } catch (err) {
      console.error(err)
    }
  }

  const handleConsultAI = (promptText: string) => {
    if (onOpenChatWithPrompt) {
      onOpenChatWithPrompt(promptText)
    } else {
      onNavigate('chat')
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 animate-fade-in">
      {/* Welcome & Farm Profile Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-border glass p-6 sm:p-8 glow-primary">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-primary/20 blur-[100px]" />
        </div>

        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                Smart Agriculture Hub
              </span>
              <button
                type="button"
                onClick={() => setIsLocationModalOpen(true)}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary/80 px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-secondary"
              >
                <MapPin className="h-3 w-3 text-primary" />
                {user?.location_name || 'Set Location'} · {user?.main_crop || 'Tomato'} 🌱
              </button>
            </div>

            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Welcome back, {user?.name || 'Farmer'} 🌱
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Monitor real-time weather risks, view 7-day crop protection alerts, scan infected leaves with deep AI vision, and consult your 24/7 Krishi Assistant.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('analyze')}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-xs sm:text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:scale-105 active:scale-95 glow-primary"
            >
              <ScanLine className="h-4 w-4" />
              Analyze New Leaf
            </button>
            <button
              type="button"
              onClick={() => onNavigate('chat')}
              className="inline-flex items-center gap-2 rounded-full border border-border glass px-5 py-3 text-xs sm:text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              <MessageSquare className="h-4 w-4 text-primary" />
              Ask Krishi AI
            </button>
          </div>
        </div>
      </div>

      {/* 1. Live Weather & 7-Day Forecast Section */}
      <WeatherWidget
        weatherData={weatherData}
        isLoading={isLoadingWeather}
        onEditLocation={() => setIsLocationModalOpen(true)}
        onRefresh={refreshWeatherOnly}
      />

      {/* 2. Farm Weather & Crop Protection Alerts Section */}
      {alerts.length > 0 && (
        <FarmAlertsWidget
          alerts={alerts}
          onMarkRead={handleMarkAlertRead}
          onDismiss={handleDismissAlert}
          onConsultAI={handleConsultAI}
        />
      )}

      {/* 3. Quick Action Grid */}
      <div className="grid gap-5 sm:grid-cols-3">
        <div
          onClick={() => onNavigate('analyze')}
          className="group cursor-pointer rounded-3xl border border-border glass p-6 transition-all hover:border-primary/50 hover:shadow-xl"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary group-hover:scale-110 transition-transform">
            <ScanLine className="h-6 w-6" />
          </div>
          <h3 className="font-display text-lg font-bold text-foreground">Crop Disease Scanner</h3>
          <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
            Upload or take a photo of Tomato, Potato, or Rice leaves for instant CV lesion & PyTorch analysis.
          </p>
          <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-primary">
            Launch Scanner <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        <div
          onClick={() => onNavigate('chat')}
          className="group cursor-pointer rounded-3xl border border-border glass p-6 transition-all hover:border-primary/50 hover:shadow-xl"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary group-hover:scale-110 transition-transform">
            <MessageSquare className="h-6 w-6" />
          </div>
          <h3 className="font-display text-lg font-bold text-foreground">AI Agriculture Assistant</h3>
          <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
            Chat in English, हिन्दी, or Hinglish. Ask about live weather, disease treatments, organic pest control, and watering.
          </p>
          <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-primary">
            Start Consultation <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        <div
          onClick={() => onNavigate('history')}
          className="group cursor-pointer rounded-3xl border border-border glass p-6 transition-all hover:border-primary/50 hover:shadow-xl"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary group-hover:scale-110 transition-transform">
            <History className="h-6 w-6" />
          </div>
          <h3 className="font-display text-lg font-bold text-foreground">Cloud Scan History</h3>
          <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
            Review past disease diagnoses, symptoms, chemical treatments, and regrowth instructions.
          </p>
          <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-primary">
            Browse Records <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </div>

      {/* 4. Recent Scans & Consultations Split */}
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Left: Recent Scans */}
        <div className="rounded-3xl border border-border glass p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Leaf className="h-5 w-5 text-primary" />
              <h3 className="font-display text-lg font-bold">Recent Crop Scans</h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="text-xs font-semibold text-primary hover:underline"
            >
              View All
            </button>
          </div>

          {isLoading ? (
            <div className="flex h-44 items-center justify-center text-muted-foreground gap-2">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
              <span className="text-xs">Loading recent scans...</span>
            </div>
          ) : recentScans.length === 0 ? (
            <div className="flex h-44 flex-col items-center justify-center text-center p-4">
              <p className="text-xs text-muted-foreground">No crop scan records saved yet.</p>
              <button
                type="button"
                onClick={() => onNavigate('analyze')}
                className="mt-3 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm"
              >
                Scan First Leaf
              </button>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {recentScans.map((scan) => (
                <div
                  key={scan.id}
                  onClick={() => onNavigate('history')}
                  className="group flex cursor-pointer gap-3 rounded-2xl border border-border bg-card/50 p-3 transition-colors hover:border-primary/40 hover:bg-secondary/40"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-border bg-secondary">
                    <img
                      src={scan.image.startsWith('/') ? scan.image : `http://localhost:8000${scan.image}`}
                      alt={scan.disease}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground truncate">
                      {translateCropName(scan.crop, currentLang)}
                    </p>
                    <h4 className="font-display text-sm font-bold text-foreground truncate">
                      {translateDiseaseName(scan.disease, currentLang)}
                    </h4>
                    <p className="mt-1 text-[11px] font-medium text-primary">
                      {Math.round(scan.confidence)}% Confidence
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Active Consultations & Weather Tips */}
        <div className="space-y-6">
          {/* Active Chats */}
          <div className="rounded-3xl border border-border glass p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-primary" />
                <h3 className="font-display text-lg font-bold">Recent Consultations</h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('chat')}
                className="text-xs font-semibold text-primary hover:underline"
              >
                Open Chat
              </button>
            </div>

            {isLoading ? (
              <div className="flex h-32 items-center justify-center text-muted-foreground gap-2">
                <Loader2 className="h-5 w-5 animate-spin text-primary" />
              </div>
            ) : recentChats.length === 0 ? (
              <p className="text-xs text-muted-foreground">No recent conversations. Ask a question anytime!</p>
            ) : (
              <div className="space-y-2">
                {recentChats.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => onNavigate('chat')}
                    className="flex cursor-pointer items-center justify-between rounded-xl border border-border bg-card/40 px-3.5 py-2.5 text-xs transition-colors hover:border-primary/40 hover:bg-secondary/40"
                  >
                    <span className="font-medium text-foreground truncate max-w-[200px]">{c.title}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Agronomic Tips */}
          <div className="rounded-3xl border border-border bg-secondary/40 p-5">
            <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider mb-2">
              <CloudSun className="h-4 w-4" />
              Weather-Smart Advisory
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Always monitor 48-hour rain probabilities before applying granular fertilizer or fungicides. Post-rain saturated soil accelerates fungal spore propagation.
            </p>
          </div>
        </div>
      </div>

      {/* Location Onboarding / Settings Modal */}
      <LocationOnboardingModal
        isOpen={isLocationModalOpen}
        user={user}
        onClose={() => setIsLocationModalOpen(false)}
        onSaved={(updated) => {
          if (setUser) setUser(updated)
          refreshWeatherOnly()
        }}
      />
    </div>
  )
}
