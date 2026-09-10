'use client'

import React, { useState, useEffect } from 'react'
import {
  Building2,
  ShieldCheck,
  AlertTriangle,
  Send,
  CheckCircle2,
  PhoneCall,
  Mail,
  MapPin,
  TrendingDown,
  Users,
  Sprout,
  DollarSign,
  Radio,
  FileCheck,
  RefreshCw,
  Sparkles,
} from 'lucide-react'
import { surveillanceApi } from '@/services/api'
import type { StateSurveillanceData, TalukaCluster, KVKInfo } from '@/types/prediction'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/context/LanguageContext'

interface StateOfficialDashboardProps {
  onNavigate?: (tab: any) => void
}

export function StateOfficialDashboard({ onNavigate }: StateOfficialDashboardProps) {
  const { currentLang } = useLanguage()

  const [data, setData] = useState<StateSurveillanceData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedRiskFilter, setSelectedRiskFilter] = useState<'ALL' | 'RED' | 'AMBER' | 'GREEN'>('ALL')
  const [broadcastTaluka, setBroadcastTaluka] = useState<string>('Junnar')
  const [broadcastCrop, setBroadcastCrop] = useState<string>('Tomato')
  const [broadcastMessage, setBroadcastMessage] = useState<string>(
    '⚠️ कृषी विभाग सूचना: जुन्नर तालुक्यात टोमॅटो पिकावर करपा (Early Blight) रोगाचा प्रादुर्भाव वाढत आहे. शेतकरी बांधवांनी तातडीने जैविक बुरशीनाशक फवारणी करावी व अतिरिक्त रासायनिक फवारणी टाळावी.'
  )
  const [isBroadcasting, setIsBroadcasting] = useState(false)
  const [broadcastSuccess, setBroadcastSuccess] = useState<any | null>(null)

  const loadData = async () => {
    setIsLoading(true)
    try {
      const res = await surveillanceApi.getSurveillanceDashboard()
      setData(res)
    } catch (err) {
      console.error('Failed to load state surveillance data:', err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleBroadcast = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!broadcastMessage.trim()) return
    setIsBroadcasting(true)
    try {
      const res = await surveillanceApi.broadcastAdvisory({
        taluka: broadcastTaluka,
        crop: broadcastCrop,
        advisory_message: broadcastMessage,
        target_alert_level: 'RED',
      })
      setBroadcastSuccess(res)
    } catch (err) {
      console.error(err)
    } finally {
      setIsBroadcasting(false)
    }
  }

  const filteredClusters = data?.taluka_clusters.filter((c) => {
    if (selectedRiskFilter === 'ALL') return true
    if (selectedRiskFilter === 'RED') return c.risk_level.includes('RED')
    if (selectedRiskFilter === 'AMBER') return c.risk_level.includes('AMBER')
    if (selectedRiskFilter === 'GREEN') return c.risk_level.includes('GREEN')
    return true
  })

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 animate-fade-in">
      {/* Official Government Header Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-border glass p-6 sm:p-8 glow-primary">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-emerald-500/10 blur-[100px]" />
        </div>

        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                <Building2 className="h-3.5 w-3.5" />
                {currentLang === 'mr'
                  ? 'महाराष्ट्र शासन • MSInS समस्या विवरण २६१३१'
                  : currentLang === 'hi'
                  ? 'महाराष्ट्र सरकार • MSInS समस्या विवरण 26131'
                  : 'Government of Maharashtra · MSInS Problem Statement 26131'}
              </span>
              <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                {currentLang === 'mr' ? 'कृषी विभाग राज्यस्तरीय सर्व्हेक्षण पोर्टल' : currentLang === 'hi' ? 'कृषि विभाग राज्यस्तरीय निगरानी पोर्टल' : 'Department of Agriculture Surveillance Portal'}
              </span>
            </div>

            <h1 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              {currentLang === 'mr'
                ? '🏛️ राज्यस्तरीय पीक रोग व कीड सर्व्हेक्षण केंद्र'
                : currentLang === 'hi'
                ? '🏛️ राज्यस्तरीय फसल रोग एवं कीट निगरानी केंद्र'
                : '🏛️ Statewide Crop Disease & Outbreak Surveillance'}
            </h1>
            <p className="mt-2 max-w-2xl text-xs sm:text-sm leading-relaxed text-muted-foreground">
              {currentLang === 'mr'
                ? 'रिअल-टाइम तालुकास्तरीय रोग प्रादुर्भाव मॅपिंग, हॉटस्पॉट क्लस्टर्स ट्रॅकिंग, रासायनिक कीटकनाशक बचत आणि थेट बहुभाषिक शेतकरी सल्लागार यंत्रणा.'
                : currentLang === 'hi'
                ? 'वास्तविक समय तालुकास्तरीय प्रकोप मैपिंग, हॉटस्पॉट क्लस्टर ट्रैकिंग, कीटनाशक बचत एवं सीधा बहुभाषी किसान परामर्श तंत्र।'
                : 'Real-time epidemiological mapping, taluka hotspot tracking, aggregate chemical reduction metrics, and instant multilingual advisory broadcast.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={loadData}
              className="inline-flex items-center gap-2 rounded-full border border-border glass px-4 py-2.5 text-xs font-semibold text-foreground hover:bg-secondary transition-all"
            >
              <RefreshCw className={cn('h-3.5 w-3.5', isLoading && 'animate-spin')} />
              {currentLang === 'mr' ? 'माहिती अद्ययावत करा' : currentLang === 'hi' ? 'डेटा रिफ्रेश करें' : 'Refresh Telemetry'}
            </button>
          </div>
        </div>
      </div>

      {/* Top Aggregated Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-border glass p-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-muted-foreground uppercase">
              {currentLang === 'mr' ? 'निरीक्षणाखालील क्षेत्र' : currentLang === 'hi' ? 'निगरानी में कुल रकबा' : 'Acreage Under Watch'}
            </span>
            <div className="h-9 w-9 rounded-xl bg-primary/15 flex items-center justify-center text-primary">
              <Sprout className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 font-display text-2xl sm:text-3xl font-black text-foreground">
            {data?.statewide_metrics.total_acres_monitored.toLocaleString() || '7,980.5'}{' '}
            <span className="text-xs font-normal text-muted-foreground">{currentLang === 'mr' ? 'एकर' : currentLang === 'hi' ? 'एकड़' : 'Acres'}</span>
          </p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {currentLang === 'mr' ? 'सक्रिय डिजिटल शेत प्लॉट्स' : currentLang === 'hi' ? 'सक्रिय डिजिटल खेत प्लॉट्स' : 'Active digital farm plots scanned'}
          </p>
        </div>

        <div className="rounded-3xl border border-border glass p-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-muted-foreground uppercase">
              {currentLang === 'mr' ? 'संरक्षित शेतकरी' : currentLang === 'hi' ? 'सुरक्षित किसान' : 'Protected Smallholders'}
            </span>
            <div className="h-9 w-9 rounded-xl bg-blue-500/15 flex items-center justify-center text-blue-400">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 font-display text-2xl sm:text-3xl font-black text-foreground">
            {data?.statewide_metrics.total_farmers_covered.toLocaleString() || '4,592'}{' '}
            <span className="text-xs font-normal text-muted-foreground">{currentLang === 'mr' ? 'शेतकरी' : currentLang === 'hi' ? 'किसान' : 'Farmers'}</span>
          </p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {currentLang === 'mr' ? 'थेट पूर्वसूचना प्राप्तकर्ते' : currentLang === 'hi' ? 'सीधा पूर्वसूचना प्राप्तकर्ता' : 'Directly receiving early advisories'}
          </p>
        </div>

        <div className="rounded-3xl border border-border glass p-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-muted-foreground uppercase">
              {currentLang === 'mr' ? 'कीटकनाशक बचत' : currentLang === 'hi' ? 'कीटनाशक में कमी' : 'Pesticide Reduction'}
            </span>
            <div className="h-9 w-9 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400">
              <TrendingDown className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 font-display text-2xl sm:text-3xl font-black text-emerald-400">
            {data?.statewide_metrics.total_pesticide_reduced_kg.toLocaleString() || '23,550'}{' '}
            <span className="text-xs font-normal text-muted-foreground">{currentLang === 'mr' ? 'किलो' : currentLang === 'hi' ? 'किग्रा' : 'kg'}</span>
          </p>
          <p className="mt-1 text-[11px] text-emerald-300 font-medium">
            {currentLang === 'mr' ? 'VRA अचूक फवारणीमुळे बचत' : currentLang === 'hi' ? 'VRA सटीक छिड़काव द्वारा बचत' : 'Saved via VRA targeted spraying'}
          </p>
        </div>

        <div className="rounded-3xl border border-border glass p-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-muted-foreground uppercase">
              {currentLang === 'mr' ? 'राज्यस्तरीय शेतकरी बचत' : currentLang === 'hi' ? 'राज्यस्तरीय किसान बचत' : 'State Farm Savings'}
            </span>
            <div className="h-9 w-9 rounded-xl bg-amber-500/15 flex items-center justify-center text-amber-400">
              <DollarSign className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 font-display text-2xl sm:text-3xl font-black text-amber-400">
            ₹{((data?.statewide_metrics.total_economic_savings_inr || 9440000) / 100000).toFixed(1)} {currentLang === 'mr' ? 'लाख' : currentLang === 'hi' ? 'लाख' : 'Lakhs'}
          </p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {currentLang === 'mr' ? 'शेतकऱ्यांची प्रत्यक्ष खर्च बचत' : currentLang === 'hi' ? 'किसानों की सीधी लागत बचत' : 'Direct cost savings for growers'}
          </p>
        </div>
      </div>

      {/* Main Grid: Taluka Matrix + Broadcast Engine */}
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        {/* Left: Taluka Outbreak Matrix & Hotspot Clusters */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-border glass p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-foreground flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  {currentLang === 'mr' ? 'महाराष्ट्र तालुकास्तरीय प्रादुर्भाव सारणी' : currentLang === 'hi' ? 'महाराष्ट्र तालुकास्तरीय प्रकोप मैट्रिक्स' : 'Maharashtra Taluka Outbreak Matrix'}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {currentLang === 'mr' ? 'तालुकावार रोग जोखीम आणि हवामान ट्रिगर माहिती' : currentLang === 'hi' ? 'तालुकावार रोग जोखिम एवं मौसम ट्रिगर जानकारी' : 'Aggregated risk assessment and climate triggers per agricultural taluka'}
                </p>
              </div>

              {/* Filter Tabs */}
              <div className="flex items-center gap-1 rounded-xl bg-secondary/60 p-1 text-[11px] font-semibold">
                {(['ALL', 'RED', 'AMBER', 'GREEN'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSelectedRiskFilter(lvl)}
                    className={cn(
                      'px-2.5 py-1 rounded-lg transition-all',
                      selectedRiskFilter === lvl
                        ? 'bg-background text-foreground shadow-sm font-bold'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {lvl === 'ALL' ? (currentLang === 'mr' ? 'सर्व' : currentLang === 'hi' ? 'सभी' : 'ALL') : lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Taluka Cards */}
            <div className="space-y-3 pt-2">
              {filteredClusters?.map((t) => {
                const isRed = t.risk_level.includes('RED')
                const isAmber = t.risk_level.includes('AMBER')
                return (
                  <div
                    key={t.id}
                    className={cn(
                      'p-4 rounded-2xl border transition-all space-y-3',
                      isRed
                        ? 'border-rose-500/40 bg-rose-500/5 hover:border-rose-500/70'
                        : isAmber
                        ? 'border-amber-500/40 bg-amber-500/5 hover:border-amber-500/70'
                        : 'border-emerald-500/30 bg-emerald-500/5 hover:border-emerald-500/60'
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-base font-extrabold text-foreground">
                          {t.taluka}, {t.district}
                        </span>
                        <span className="rounded-full border border-border bg-secondary/80 px-2 py-0.5 text-[10px] font-semibold text-foreground">
                          {t.crop}
                        </span>
                      </div>

                      <span
                        className={cn(
                          'text-[11px] font-extrabold px-3 py-0.5 rounded-full uppercase',
                          isRed
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                            : isAmber
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        )}
                      >
                        {t.risk_level}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                      <div className="rounded-xl bg-black/20 p-2">
                        <span className="text-[10px] text-muted-foreground block">{currentLang === 'mr' ? 'स्कॅन केलेले क्षेत्र' : currentLang === 'hi' ? 'स्कैन रकबा' : 'Scanned Area'}</span>
                        <span className="font-bold text-foreground">{t.acreage_scanned} ac</span>
                      </div>
                      <div className="rounded-xl bg-black/20 p-2">
                        <span className="text-[10px] text-muted-foreground block">{currentLang === 'mr' ? 'सक्रिय हॉटस्पॉट्स' : currentLang === 'hi' ? 'सक्रिय हॉटस्पॉट्स' : 'Active Hotspots'}</span>
                        <span className="font-bold text-rose-400">{t.active_hotspots} plots</span>
                      </div>
                      <div className="rounded-xl bg-black/20 p-2">
                        <span className="text-[10px] text-muted-foreground block">{currentLang === 'mr' ? 'शेतकरी संख्या' : currentLang === 'hi' ? 'किसान संख्या' : 'Farmers Protected'}</span>
                        <span className="font-bold text-foreground">{t.farmers_count}</span>
                      </div>
                      <div className="rounded-xl bg-black/20 p-2">
                        <span className="text-[10px] text-muted-foreground block">{currentLang === 'mr' ? 'औषध बचत' : currentLang === 'hi' ? 'दवा बचत' : 'Chemical Saved'}</span>
                        <span className="font-bold text-emerald-400">{t.chemical_saved_kg} kg</span>
                      </div>
                    </div>

                    <div className="text-xs text-muted-foreground flex items-center justify-between border-t border-border/40 pt-2">
                      <span>
                        <strong className="text-foreground">{currentLang === 'mr' ? 'मुख्य प्रादुर्भाव:' : currentLang === 'hi' ? 'प्रमुख प्रकोप:' : 'Dominant Issue:'}</strong> {t.dominant_issue}
                      </span>
                      <span className="text-[11px] text-amber-300/80 italic">
                        ☁️ {t.weather_trigger}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right: 1-Click Multilingual Advisory Broadcast & KVK Network */}
        <div className="space-y-6">
          {/* Broadcast Card */}
          <div className="rounded-3xl border border-border glass p-6 space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                <Radio className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-foreground">
                  {currentLang === 'mr' ? '१-क्लिक शेतकरी सल्लागार संदेश (Broadcast)' : currentLang === 'hi' ? '1-क्लिक किसान परामर्श प्रसारण (Broadcast)' : '1-Click Farmer Advisory Broadcast'}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {currentLang === 'mr' ? 'थेट SMS आणि WhatsApp पूर्वसूचना प्रणाली' : currentLang === 'hi' ? 'सीधा SMS एवं WhatsApp पूर्वसूचना प्रणाली' : 'Direct SMS & WhatsApp Early Warning System'}
                </p>
              </div>
            </div>

            <form onSubmit={handleBroadcast} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">
                  {currentLang === 'mr' ? 'लक्ष्य तालुका निवडा' : currentLang === 'hi' ? 'लक्षित तालुका चुनें' : 'Target Taluka Hotspot'}
                </label>
                <select
                  value={broadcastTaluka}
                  onChange={(e) => setBroadcastTaluka(e.target.value)}
                  className="w-full rounded-xl border border-border bg-secondary/50 px-3 py-2 text-xs font-semibold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="Junnar">Junnar (Pune) - 842 Farmers</option>
                  <option value="Niphad">Niphad (Nashik) - 1,250 Farmers</option>
                  <option value="Paithan">Paithan (Chhatrapati Sambhajinagar) - 1,890 Farmers</option>
                  <option value="Baramati">Baramati (Pune) - 610 Farmers</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">
                  {currentLang === 'mr' ? 'सल्लागार संदेश (मराठी / हिंदी / इंग्रजी)' : currentLang === 'hi' ? 'परामर्श संदेश (मराठी / हिंदी / अंग्रेजी)' : 'Broadcast Advisory Message (Marathi / Hindi / English)'}
                </label>
                <textarea
                  rows={4}
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  className="w-full rounded-xl border border-border bg-secondary/50 p-3 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary leading-relaxed"
                  placeholder="Enter official agricultural advisory..."
                />
              </div>

              <button
                type="submit"
                disabled={isBroadcasting}
                className="w-full flex items-center justify-center gap-2 rounded-2xl bg-primary py-3 text-xs font-bold text-primary-foreground shadow-md hover:opacity-90 active:scale-98 transition-all disabled:opacity-50"
              >
                {isBroadcasting ? (
                  <>
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    {currentLang === 'mr' ? 'संदेश पाठवणे सुरू आहे...' : currentLang === 'hi' ? 'संदेश भेजा जा रहा है...' : 'Dispatches in Progress...'}
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    {currentLang === 'mr' ? 'शेतकऱ्यांना संदेश प्रसारित करा' : currentLang === 'hi' ? 'किसानों को परामर्श प्रसारित करें' : 'Dispatch Advisory to Registered Farmers'}
                  </>
                )}
              </button>
            </form>

            {broadcastSuccess && (
              <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs space-y-1 animate-fade-in">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <CheckCircle2 className="h-4 w-4" />
                  {currentLang === 'mr' ? 'सल्लागार संदेश यशस्वीपणे पाठवला गेला!' : currentLang === 'hi' ? 'परामर्श संदेश सफलतापूर्वक प्रसारित हुआ!' : 'Advisory Broadcast Dispatched Successfully!'}
                </div>
                <p className="text-muted-foreground">
                  Broadcast ID: <code className="text-foreground font-mono">{broadcastSuccess.broadcast_id}</code>
                </p>
                <p className="text-muted-foreground">
                  {currentLang === 'mr' ? `${broadcastSuccess.taluka} तालुक्यातील ${broadcastSuccess.delivered_sms_count} शेतकऱ्यांना SMS पोहोचवला.` : currentLang === 'hi' ? `${broadcastSuccess.taluka} तालुका के ${broadcastSuccess.delivered_sms_count} किसानों को SMS भेजा गया।` : `Delivered to ${broadcastSuccess.delivered_sms_count} farmers in ${broadcastSuccess.taluka}.`}
                </p>
              </div>
            )}
          </div>

          {/* KVK Diagnostic Hub Network */}
          <div className="rounded-3xl border border-border glass p-6 space-y-3">
            <h3 className="font-display text-base font-bold text-foreground flex items-center gap-2">
              <FileCheck className="h-4 w-4 text-primary" />
              {currentLang === 'mr' ? 'महाराष्ट्र कृषी विज्ञान केंद्र (KVK) नेटवर्क' : currentLang === 'hi' ? 'महाराष्ट्र कृषि विज्ञान केंद्र (KVK) नेटवर्क' : 'Maharashtra KVK Diagnostic Hubs'}
            </h3>
            <p className="text-xs text-muted-foreground">
              {currentLang === 'mr' ? 'डिजिटल निदान तिकीट स्वीकारणारी अधिकृत संशोधन केंद्रे.' : currentLang === 'hi' ? 'डिजिटल निदान टिकट प्राप्त करने वाले आधिकारिक अनुसंधान केंद्र।' : 'Krishi Vigyan Kendras receiving escalated digital diagnostic dossiers.'}
            </p>

            <div className="space-y-2 pt-1">
              {data?.kvk_network.map((kvk) => (
                <div
                  key={kvk.id}
                  className="rounded-2xl border border-border/80 bg-secondary/30 p-3 text-xs space-y-1 hover:border-primary/50 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-foreground">{kvk.name}</span>
                    <span className="text-[10px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      {kvk.district}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    {currentLang === 'mr' ? 'विशेषज्ञता:' : currentLang === 'hi' ? 'विशेषज्ञता:' : 'Specialty:'} {kvk.specialization}
                  </p>
                  <p className="text-[11px] text-emerald-400 flex items-center gap-1.5 pt-0.5">
                    <PhoneCall className="h-3 w-3" />
                    {kvk.expert_contact} · {kvk.email}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
