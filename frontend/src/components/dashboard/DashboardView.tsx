import { resolveImageUrl } from '@/lib/utils'
'use client'

import React, { useState, useEffect } from 'react'
import {
  ScanLine,
  Layers,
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
  Bug,
  Building2,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/context/LanguageContext'
import { historyApi, chatApi, weatherApi } from '@/services/api'
import type { HistoryItem, ConversationItem, WeatherData, WeatherAlertItem, UserProfile } from '@/types/prediction'
import { translateCropName, translateDiseaseName } from '@/lib/translations'
import { WeatherWidget } from '@/components/weather/WeatherWidget'
import { FarmAlertsWidget } from '@/components/weather/FarmAlertsWidget'
import { LocationOnboardingModal } from '@/components/weather/LocationOnboardingModal'
import { cn } from '@/lib/utils'

interface DashboardViewProps {
  onNavigate: (tab: 'dashboard' | 'analyze' | 'acre' | 'pest' | 'surveillance' | 'chat' | 'history') => void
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
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                {currentLang === 'mr' ? 'महाराष्ट्र शासन MSInS २६१३१ • स्मार्ट शेती हब' : currentLang === 'hi' ? 'महाराष्ट्र सरकार MSInS 26131 • स्मार्ट कृषि हब' : 'Smart Agriculture Hub'}
              </span>
              <button
                type="button"
                onClick={() => setIsLocationModalOpen(true)}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary/80 px-2.5 py-1 text-[11px] font-bold text-foreground hover:bg-secondary"
              >
                <MapPin className="h-3 w-3 text-primary" />
                {user?.location_name || (currentLang === 'mr' ? 'स्थान निवडा' : currentLang === 'hi' ? 'स्थान चुनें' : 'Set Location')} · {user?.main_crop || (currentLang === 'mr' ? 'टोमॅटो' : 'Tomato')} 🌱
              </button>
            </div>

            <h2 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              {currentLang === 'mr' ? `पुन्हा स्वागत आहे, ${user?.name || 'शेतकरी'} 🌱` : currentLang === 'hi' ? `स्वागत है, ${user?.name || 'किसान'} 🌱` : `Welcome back, ${user?.name || 'Farmer'} 🌱`}
            </h2>
            <p className="mt-2 max-w-2xl text-xs sm:text-sm leading-relaxed text-muted-foreground">
              {currentLang === 'mr'
                ? 'रिअल-टाइम हवामान जोखीम, ७-दिवसीय पीक संरक्षण सूचना, पानांचे AI रोग निदान, एकर शेत स्कॅनर आणि २४/७ कृषी सल्लागार.'
                : currentLang === 'hi'
                ? 'मौसम जोखिम पूर्वानुमान, 7-दिवसीय फसल सुरक्षा अलर्ट, पत्तियों की AI रोग पहचान, एकड़ खेत स्कैनर एवं 24/7 कृषि सलाहकार।'
                : 'Monitor real-time weather risks, view 7-day crop protection alerts, scan infected leaves with deep AI vision, and consult your 24/7 Krishi Assistant.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => onNavigate('analyze')}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-primary-foreground shadow-sm transition-transform hover:scale-105 active:scale-95 glow-primary"
            >
              <ScanLine className="h-4 w-4" />
              {currentLang === 'mr' ? 'नवीन पान तपासा' : currentLang === 'hi' ? 'नई पत्ती जांचें' : 'Analyze New Leaf'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('pest')}
              className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-amber-300 transition-colors hover:bg-amber-500/20"
            >
              <Bug className="h-4 w-4" />
              {currentLang === 'mr' ? '🪤 कीड सापळा' : currentLang === 'hi' ? '🪤 कीट ट्रैप' : 'Pest Trap'}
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

      {/* 3. Core 4 Modules Grid (Leaf Doctor, Acre Scanner, Pest Trap, State Hub) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base sm:text-lg font-extrabold text-foreground flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            {currentLang === 'mr' ? 'क्रॉपगार्ड AI मुख्य प्रणाली मॉड्यूल्स' : currentLang === 'hi' ? 'क्रॉपगार्ड AI मुख्य प्रणाली मॉड्युल्स' : 'Core Precision Agriculture Engines'}
          </h3>
          <span className="text-[11px] font-bold text-muted-foreground">
            {currentLang === 'mr' ? 'सर्व ४ प्रणाली सक्रिय' : currentLang === 'hi' ? 'सभी 4 प्रणालियां सक्रिय' : 'All 4 Engines Active'}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Leaf Doctor */}
          <div
            onClick={() => onNavigate('analyze')}
            className="group cursor-pointer rounded-3xl border border-border glass p-5 transition-all hover:border-primary/50 hover:shadow-xl hover:scale-[1.02]"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary group-hover:scale-110 transition-transform">
              <ScanLine className="h-6 w-6" />
            </div>
            <h4 className="font-display text-base font-bold text-foreground">
              {currentLang === 'mr' ? '१. रोप डॉक्टर (पान स्कॅनर)' : currentLang === 'hi' ? '1. पौधा डॉक्टर (पत्ती स्कैनर)' : '1. Leaf Doctor Scanner'}
            </h4>
            <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
              {currentLang === 'mr'
                ? 'एका पानाचा फोटो अपलोड करा. <८०ms मध्ये रोग निदान, तीव्रतेचा अंदाज आणि ३-टप्प्यांची ICAR उपाययोजना.'
                : currentLang === 'hi'
                ? 'एकल पत्ती फोटो अपलोड करें। <80ms में रोग पहचान, गंभीरता एवं 3-स्तरीय ICAR उपचार।'
                : 'Upload single leaf photos for CV lesion segmentation, risk scoring, and 3-tier ICAR IPM prescriptions.'}
            </p>
            <div className="mt-4 flex items-center gap-1 text-xs font-bold text-primary">
              {currentLang === 'mr' ? 'रोप डॉक्टर सुरू करा' : currentLang === 'hi' ? 'पौधा डॉक्टर शुरू करें' : 'Launch Leaf Doctor'} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>

          {/* Card 2: 2-Acre Field Scanner */}
          <div
            onClick={() => onNavigate('acre')}
            className="group cursor-pointer rounded-3xl border border-emerald-500/40 bg-emerald-950/10 p-5 transition-all hover:border-emerald-500/70 hover:shadow-xl hover:scale-[1.02]"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 group-hover:scale-110 transition-transform">
              <Layers className="h-6 w-6" />
            </div>
            <h4 className="font-display text-base font-bold text-emerald-300">
              {currentLang === 'mr' ? '२. 🌾 एकर शेत स्कॅनर' : currentLang === 'hi' ? '2. 🌾 एकड़ खेत स्कैनर' : '2. 🌾 Acre Field Scanner'}
            </h4>
            <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
              {currentLang === 'mr'
                ? '२ एकर ड्रोन ऑर्थोमोझॅक, ४ महत्त्वपूर्ण पीक टप्पे, मल्टी-स्पेक्ट्रल (ExG, Thermal, NDVI) आणि VRA अचूक फवारणी बचत.'
                : currentLang === 'hi'
                ? '2-एकड़ ड्रोन ऑर्थोमोज़ैक, 4 महत्वपूर्ण फसल चरण, मल्टी-स्पेक्ट्रल (ExG, Thermal, NDVI) एवं VRA सटीक बचत।'
                : 'Multi-spectral drone orthomosaics, 4 phenological stages, and Variable-Rate Application (VRA) prescriptions.'}
            </p>
            <div className="mt-4 flex items-center gap-1 text-xs font-bold text-emerald-400">
              {currentLang === 'mr' ? 'एकर स्कॅनर उघडा' : currentLang === 'hi' ? 'एकड़ स्कैनर खोलें' : 'Open Acre Scanner'} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>

          {/* Card 3: Pest Trap Counter (ETL) */}
          <div
            onClick={() => onNavigate('pest')}
            className="group cursor-pointer rounded-3xl border border-amber-500/40 bg-amber-950/10 p-5 transition-all hover:border-amber-500/70 hover:shadow-xl hover:scale-[1.02]"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-400 group-hover:scale-110 transition-transform">
              <Bug className="h-6 w-6" />
            </div>
            <h4 className="font-display text-base font-bold text-amber-300">
              {currentLang === 'mr' ? '३. 🪤 कीड सापळा काउण्टर (ETL)' : currentLang === 'hi' ? '3. 🪤 कीट ट्रैप काउंटर (ETL)' : '3. 🪤 Pest Trap Counter (ETL)'}
            </h4>
            <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
              {currentLang === 'mr'
                ? 'पिवळे चिकट सापळे व फेरोमोन ल्युअर्सची कॉम्प्युटर व्हिजनद्वारे कीड मोजणी आणि CIBRC आर्थिक नुकसान मर्यादा (ETL) तपासणी.'
                : currentLang === 'hi'
                ? 'पीले चिपचिपे ट्रैप एवं फेरोमोन ल्यूर की स्वचालित कीट गणना और CIBRC आर्थिक क्षति सीमा (ETL) जांच।'
                : 'Optical sticky trap & pheromone counting with CIBRC Economic Threshold Level (ETL) alerts.'}
            </p>
            <div className="mt-4 flex items-center gap-1 text-xs font-bold text-amber-400">
              {currentLang === 'mr' ? 'सापळा तपासा' : currentLang === 'hi' ? 'ट्रैप जांचें' : 'Analyze Traps'} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>

          {/* Card 4: State Surveillance Hub */}
          <div
            onClick={() => onNavigate('surveillance')}
            className="group cursor-pointer rounded-3xl border border-blue-500/40 bg-blue-950/10 p-5 transition-all hover:border-blue-500/70 hover:shadow-xl hover:scale-[1.02]"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-400 group-hover:scale-110 transition-transform">
              <Building2 className="h-6 w-6" />
            </div>
            <h4 className="font-display text-base font-bold text-blue-300">
              {currentLang === 'mr' ? '४. 🏛️ राज्य सर्व्हेक्षण केंद्र' : currentLang === 'hi' ? '4. 🏛️ राज्य निगरानी केंद्र' : '4. 🏛️ State Surveillance Hub'}
            </h4>
            <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
              {currentLang === 'mr'
                ? 'महाराष्ट्र तालुकास्तरीय प्रादुर्भाव मॅप (जुन्नर, निफाड, पैठण), KVK रेफरल तिकीट आणि थेट १-क्लिक SMS पूर्वसूचना.'
                : currentLang === 'hi'
                ? 'महाराष्ट्र तालुकास्तरीय प्रकोप मैप (जुन्नर, निफाड, पैठण), KVK रेफरल टिकट एवं सीधा 1-क्लिक SMS प्रसारण।'
                : 'Maharashtra taluka outbreak heatmaps, KVK referrals, and 1-click early warning advisory broadcasts.'}
            </p>
            <div className="mt-4 flex items-center gap-1 text-xs font-bold text-blue-400">
              {currentLang === 'mr' ? 'राज्य केंद्र पहा' : currentLang === 'hi' ? 'राज्य केंद्र देखें' : 'View State Portal'} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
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
              <h3 className="font-display text-base sm:text-lg font-bold">
                {currentLang === 'mr' ? 'अलीकडील पीक तपासणी' : currentLang === 'hi' ? 'हालिया फसल जांच' : 'Recent Crop Scans'}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="text-xs font-bold text-primary hover:underline"
            >
              {currentLang === 'mr' ? 'सर्व पहा' : currentLang === 'hi' ? 'सभी देखें' : 'View All'}
            </button>
          </div>

          {isLoading ? (
            <div className="flex h-44 items-center justify-center text-muted-foreground gap-2">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
              <span className="text-xs">{currentLang === 'mr' ? 'नोंदी लोड होत आहेत...' : currentLang === 'hi' ? 'रिकॉर्ड लोड हो रहे हैं...' : 'Loading recent scans...'}</span>
            </div>
          ) : recentScans.length === 0 ? (
            <div className="flex h-44 flex-col items-center justify-center text-center p-4">
              <p className="text-xs text-muted-foreground">{currentLang === 'mr' ? 'कोणतीही तपासणी नोंद आढळली नाही.' : currentLang === 'hi' ? 'कोई फसल जांच रिकॉर्ड नहीं मिला।' : 'No crop scan records saved yet.'}</p>
              <button
                type="button"
                onClick={() => onNavigate('analyze')}
                className="mt-3 rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground shadow-sm"
              >
                {currentLang === 'mr' ? 'पहिले पान तपासा' : currentLang === 'hi' ? 'पहली पत्ती जांचें' : 'Scan First Leaf'}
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
                      src={resolveImageUrl(scan.image)}
                      alt={scan.disease}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground truncate">
                      {translateCropName(scan.crop, currentLang)}
                    </p>
                    <h4 className="font-display text-sm font-bold text-foreground truncate">
                      {translateDiseaseName(scan.disease, currentLang)}
                    </h4>
                    <p className="mt-1 text-[11px] font-bold text-primary">
                      {Math.round(scan.confidence)}% {currentLang === 'mr' ? 'अचूकता' : currentLang === 'hi' ? 'सटीकता' : 'Confidence'}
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
                <h3 className="font-display text-base sm:text-lg font-bold">
                  {currentLang === 'mr' ? 'अलीकडील सल्लामसलत' : currentLang === 'hi' ? 'हालिया परामर्श' : 'Recent Consultations'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('chat')}
                className="text-xs font-bold text-primary hover:underline"
              >
                {currentLang === 'mr' ? 'चॅट उघडा' : currentLang === 'hi' ? 'चैट खोलें' : 'Open Chat'}
              </button>
            </div>

            {isLoading ? (
              <div className="flex h-32 items-center justify-center text-muted-foreground gap-2">
                <Loader2 className="h-5 w-5 animate-spin text-primary" />
              </div>
            ) : recentChats.length === 0 ? (
              <p className="text-xs text-muted-foreground">{currentLang === 'mr' ? 'कोणताही अलीकडील सल्ला नाही. केव्हाही विचारा!' : currentLang === 'hi' ? 'कोई हालिया परामर्श नहीं है। कभी भी पूछें!' : 'No recent conversations. Ask a question anytime!'}</p>
            ) : (
              <div className="space-y-2">
                {recentChats.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => onNavigate('chat')}
                    className="flex cursor-pointer items-center justify-between rounded-xl border border-border bg-card/40 px-3.5 py-2.5 text-xs transition-colors hover:border-primary/40 hover:bg-secondary/40"
                  >
                    <span className="font-semibold text-foreground truncate max-w-[200px]">{c.title}</span>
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
              {currentLang === 'mr' ? 'हवामान आधारित कृषी सल्ला' : currentLang === 'hi' ? 'मौसम आधारित कृषि सलाह' : 'Weather-Smart Advisory'}
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {currentLang === 'mr'
                ? 'खते किंवा बुरशीनाशक फवारणीपूर्वी ४८ तासांचा पावसाचा अंदाज नक्की तपासा. पावसानंतर साचलेले पाणी बुरशीच्या वाढीस कारणीभूत ठरते.'
                : currentLang === 'hi'
                ? 'खाद या कीटनाशक छिड़काव से पहले 48 घंटे के बारिश पूर्वानुमान की जांच करें। बारिश के बाद की नमी फफूंद प्रसार बढ़ाती है।'
                : 'Always monitor 48-hour rain probabilities before applying granular fertilizer or fungicides. Post-rain saturated soil accelerates fungal spore propagation.'}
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
