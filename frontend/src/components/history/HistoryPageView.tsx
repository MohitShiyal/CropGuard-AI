import { resolveImageUrl } from '@/lib/utils'
import { CropImpactActionSection } from '@/components/scanner/CropImpactActionSection'
'use client'

import React, { useState, useEffect } from 'react'
import {
  History,
  Trash2,
  Search,
  Calendar,
  AlertTriangle,
  ShieldAlert,
  ShieldCheck,
  Loader2,
  Leaf,
  X,
  ScanLine,
  Layers,
  Zap,
  TrendingDown,
  DollarSign,
  ArrowRight,
  Eye,
  MapPin,
  Sparkles,
} from 'lucide-react'
import { historyApi, fieldApi } from '@/services/api'
import type { HistoryItem, AcreFieldScanResponse } from '@/types/prediction'
import { useLanguage } from '@/context/LanguageContext'
import {
  translateCropName,
  translateDiseaseName,
  translatePrescriptionText,
  translateSeverityBadge,
} from '@/lib/translations'
import { cn } from '@/lib/utils'

interface HistoryPageViewProps {
  onNavigate?: (tab: any) => void
}

export function HistoryPageView({ onNavigate }: HistoryPageViewProps) {
  const { currentLang, t } = useLanguage()

  const [activeTab, setActiveTab] = useState<'leaf' | 'acre'>('leaf')
  const [leafItems, setLeafItems] = useState<HistoryItem[]>([])
  const [acreItems, setAcreItems] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedLeafScan, setSelectedLeafScan] = useState<HistoryItem | null>(null)
  const [selectedAcreScan, setSelectedAcreScan] = useState<any | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const loadAllHistory = async (query = '') => {
    setIsLoading(true)
    setError(null)
    try {
      const [leafRes, acreRes] = await Promise.all([
        historyApi.getHistory(query).catch(() => ({ total: 0, items: [] })),
        fieldApi.getHistory().catch(() => []),
      ])
      setLeafItems(leafRes.items || [])
      setAcreItems(acreRes || [])
    } catch (err: any) {
      setError(err.message || 'Failed to load cloud history')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadAllHistory(search)
  }, [])

  const handleDeleteLeafScan = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (!window.confirm('Delete this leaf scan from cloud history?')) return

    setDeletingId(id)
    try {
      await historyApi.deleteScan(id)
      setLeafItems((prev) => prev.filter((item) => item.id !== id))
      if (selectedLeafScan?.id === id) setSelectedLeafScan(null)
    } catch (err: any) {
      alert(err.message || 'Failed to delete record')
    } finally {
      setDeletingId(null)
    }
  }

  const handleDeleteAcreScan = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (!window.confirm('Delete this acre field scan from cloud history?')) return

    setDeletingId(id)
    try {
      await fieldApi.deleteScan(id)
      setAcreItems((prev) => prev.filter((item) => item.id !== id))
      if (selectedAcreScan?.id === id) setSelectedAcreScan(null)
    } catch (err: any) {
      alert(err.message || 'Failed to delete field scan')
    } finally {
      setDeletingId(null)
    }
  }

  const handleClearAll = async () => {
    if (activeTab === 'leaf') {
      if (!window.confirm('Are you sure you want to clear all leaf scan records?')) return
      try {
        await historyApi.clearAll()
        setLeafItems([])
        setSelectedLeafScan(null)
      } catch (err: any) {
        alert(err.message || 'Failed to clear history')
      }
    } else {
      if (!window.confirm('Are you sure you want to clear all acre field scans?')) return
      try {
        await fieldApi.clearHistory()
        setAcreItems([])
        setSelectedAcreScan(null)
      } catch (err: any) {
        alert(err.message || 'Failed to clear field history')
      }
    }
  }

  const getRiskBadge = (risk: string) => {
    const r = risk.toLowerCase()
    if (r === 'critical' || r === 'high') {
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-destructive/30 bg-destructive/10 px-2 py-0.5 text-xs font-semibold text-destructive">
          <ShieldAlert className="h-3 w-3" />
          High Risk
        </span>
      )
    }
    if (r === 'moderate' || r === 'medium') {
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-2 py-0.5 text-xs font-semibold text-yellow-500">
          <AlertTriangle className="h-3 w-3" />
          Moderate
        </span>
      )
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
        <ShieldCheck className="h-3 w-3" />
        Low Risk
      </span>
    )
  }

  const filteredLeafItems = leafItems.filter((item) => {
    if (!search.trim()) return true
    const q = search.toLowerCase()
    return (
      item.crop.toLowerCase().includes(q) ||
      item.disease.toLowerCase().includes(q) ||
      item.risk.toLowerCase().includes(q)
    )
  })

  const filteredAcreItems = acreItems.filter((item) => {
    if (!search.trim()) return true
    const q = search.toLowerCase()
    return (
      item.plot_name?.toLowerCase().includes(q) ||
      item.crop?.toLowerCase().includes(q) ||
      item.field_status?.toLowerCase().includes(q)
    )
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 animate-fade-in space-y-6">
      {/* Top Header Card */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-border glass p-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <History className="h-6 w-6" />
          </span>
          <div>
            <h2 className="font-display text-2xl font-extrabold text-foreground">
              {currentLang === 'mr' ? 'क्लाउड तपासणी इतिहास' : currentLang === 'hi' ? 'क्लाउड जांच इतिहास' : 'Cloud Scan History'}
            </h2>
            <p className="text-xs text-muted-foreground">
              {currentLang === 'mr'
                ? `${leafItems.length + acreItems.length} तपासणी व शेताच्या नोंदी सुरक्षित खात्यात जतन आहेत`
                : currentLang === 'hi'
                ? `${leafItems.length + acreItems.length} निदान एवं खेत के रिकॉर्ड सुरक्षित खाते में दर्ज हैं`
                : `${leafItems.length + acreItems.length} diagnosis & field records stored securely in your farm account`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {(activeTab === 'leaf' ? leafItems.length > 0 : acreItems.length > 0) && (
            <button
              type="button"
              onClick={handleClearAll}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:border-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="h-3.5 w-3.5" />
              {currentLang === 'mr'
                ? `${activeTab === 'leaf' ? 'पानांचा' : 'शेताचा'} इतिहास हटवा`
                : currentLang === 'hi'
                ? `${activeTab === 'leaf' ? 'पत्ती' : 'खेत'} इतिहास हटाएं`
                : `Clear ${activeTab === 'leaf' ? 'Leaf' : 'Acre'} History`}
            </button>
          )}

          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate(activeTab === 'leaf' ? 'analyze' : 'acre')}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-90"
            >
              {activeTab === 'leaf' ? <ScanLine className="h-3.5 w-3.5" /> : <Layers className="h-3.5 w-3.5" />}
              {currentLang === 'mr'
                ? (activeTab === 'leaf' ? 'पान तपासा' : 'शेत तपासा')
                : currentLang === 'hi'
                ? (activeTab === 'leaf' ? 'पत्ती जांचें' : 'खेत जांचें')
                : (activeTab === 'leaf' ? 'Scan Leaf' : 'Scan Field')}
            </button>
          )}
        </div>
      </div>

      {/* Dual Tab Switcher: Leaf Doctor vs Acre Field Scanner */}
      <div className="flex items-center gap-2 rounded-2xl border border-border glass p-1.5 max-w-md">
        <button
          type="button"
          onClick={() => {
            setActiveTab('leaf')
            setSelectedAcreScan(null)
          }}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 rounded-xl py-2 text-xs font-bold transition-all',
            activeTab === 'leaf'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <Leaf className="h-4 w-4" />
          {currentLang === 'mr'
            ? `🌿 रोप डॉक्टर नोंदी (${leafItems.length})`
            : currentLang === 'hi'
            ? `🌿 पौधा डॉक्टर रिकॉर्ड (${leafItems.length})`
            : `Leaf Doctor Scans (${leafItems.length})`}
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab('acre')
            setSelectedLeafScan(null)
          }}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 rounded-xl py-2 text-xs font-bold transition-all',
            activeTab === 'acre'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <Layers className="h-4 w-4" />
          {currentLang === 'mr'
            ? `🌾 एकर शेत नोंदी (${acreItems.length})`
            : currentLang === 'hi'
            ? `🌾 एकड़ खेत रिकॉर्ड (${acreItems.length})`
            : `Acre Field Scans (${acreItems.length})`}
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={
            activeTab === 'leaf'
              ? (currentLang === 'mr' ? 'पीक, रोग किंवा धोका पातळी शोधा...' : currentLang === 'hi' ? 'फसल, बीमारी या जोखिम स्तर से खोजें...' : 'Search by crop, disease, or risk level...')
              : (currentLang === 'mr' ? 'प्लॉटचे नाव, पीक किंवा स्थिती शोधा...' : currentLang === 'hi' ? 'प्लॉट का नाम, फसल या स्थिति से खोजें...' : 'Search by plot name, crop, or status...')
          }
          className="w-full rounded-2xl border border-border bg-secondary/50 py-2.5 pl-10 pr-4 text-xs font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
      </div>

      {/* Error state */}
      {error && (
        <div className="rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-xs text-destructive">
          {error}
        </div>
      )}

      {/* Loading state */}
      {isLoading ? (
        <div className="flex h-64 flex-col items-center justify-center gap-3 text-muted-foreground">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-xs font-medium">
            {currentLang === 'mr' ? 'क्लाउड नोंदी आणत आहे...' : currentLang === 'hi' ? 'क्लाउड रिकॉर्ड लोड हो रहे हैं...' : 'Retrieving cloud scan records...'}
          </p>
        </div>
      ) : activeTab === 'leaf' ? (
        /* ================= LEAF SCANS TAB ================= */
        filteredLeafItems.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-3xl border border-border/80 glass text-center p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-muted-foreground">
              <Leaf className="h-6 w-6" />
            </div>
            <p className="font-display text-base font-bold text-foreground">
              {currentLang === 'mr' ? 'कोणतीही पानांची नोंद आढळली नाही' : currentLang === 'hi' ? 'कोई पत्ती जांच रिकॉर्ड नहीं मिला' : 'No Leaf Scans Found'}
            </p>
            <p className="text-xs text-muted-foreground max-w-sm">
              {currentLang === 'mr'
                ? 'रोगट पानाचा फोटो काढून रोप डॉक्टरद्वारे तपासणी करा.'
                : currentLang === 'hi'
                ? 'संक्रमित पत्ती का फोटो लेकर पौधा डॉक्टर द्वारा जांच करें।'
                : 'Use the Leaf Doctor scanner to take a photo of an infected leaf.'}
            </p>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('analyze')}
                className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground"
              >
                {currentLang === 'mr' ? 'रोप डॉक्टर सुरू करा' : currentLang === 'hi' ? 'पौधा डॉक्टर शुरू करें' : 'Launch Leaf Doctor'}
              </button>
            )}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredLeafItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedLeafScan(item)}
                className="group relative cursor-pointer overflow-hidden rounded-3xl border border-border glass p-4 transition-all hover:border-primary/50 hover:shadow-xl"
              >
                <div className="flex gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-secondary">
                    <img
                      src={resolveImageUrl(item.image)}
                      alt={item.crop}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                      onError={(e) => {
                        ;(e.target as HTMLElement).style.display = 'none'
                      }}
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-primary">
                        {translateCropName(item.crop, currentLang)}
                      </span>
                      {getRiskBadge(item.risk)}
                    </div>

                    <h4 className="font-display text-sm font-bold text-foreground truncate">
                      {translateDiseaseName(item.disease, currentLang)}
                    </h4>

                    <p className="text-[11px] text-muted-foreground">
                      {item.severity} · {item.confidence}% match
                    </p>

                    <div className="flex items-center justify-between pt-1 text-[10px] text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(item.createdAt).toLocaleDateString()}
                      </span>

                      <button
                        type="button"
                        disabled={deletingId === item.id}
                        onClick={(e) => handleDeleteLeafScan(item.id, e)}
                        className="rounded-lg p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors disabled:opacity-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        /* ================= ACRE FIELD SCANS TAB ================= */
        filteredAcreItems.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-3xl border border-border/80 glass text-center p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-muted-foreground">
              <Layers className="h-6 w-6" />
            </div>
            <p className="font-display text-base font-bold text-foreground">
              {currentLang === 'mr' ? 'कोणतीही शेत नोंद जतन केलेली नाही' : currentLang === 'hi' ? 'कोई खेत स्कैन रिकॉर्ड नहीं मिला' : 'No Field Scans Saved'}
            </p>
            <p className="text-xs text-muted-foreground max-w-sm">
              {currentLang === 'mr'
                ? 'मल्टी-स्पेक्ट्रल कॅनॉपी विश्लेषणासाठी एकर शेत स्कॅनर वापरा.'
                : currentLang === 'hi'
                ? 'मल्टी-स्पेक्ट्रल कैनोपी विश्लेषण के लिए एकड़ खेत स्कैनर का उपयोग करें।'
                : 'Use the 2-Acre Field Scanner to analyze multi-spectral canopy orthomosaics.'}
            </p>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('acre')}
                className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm"
              >
                {currentLang === 'mr' ? 'एकर स्कॅनर सुरू करा' : currentLang === 'hi' ? 'एकड़ स्कैनर शुरू करें' : 'Launch Acre Scanner'}
              </button>
            )}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredAcreItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedAcreScan(item)}
                className="group relative cursor-pointer overflow-hidden rounded-3xl border border-border glass p-4 transition-all hover:border-emerald-500/50 hover:shadow-xl space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-emerald-400 flex items-center gap-1">
                    <Layers className="h-3.5 w-3.5" />
                    {item.crop} · {item.total_acreage} Acres
                  </span>

                  <span
                    className={cn(
                      'text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase',
                      item.overall_health_score >= 80
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : item.overall_health_score >= 60
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                    )}
                  >
                    {item.overall_health_score}% Health
                  </span>
                </div>

                <div>
                  <h4 className="font-display text-sm font-bold text-foreground truncate">
                    {item.plot_name}
                  </h4>
                  <p className="text-[11px] text-muted-foreground">
                    Grid: {item.grid_type || '3x3'} · Hotspots: {item.hotspots_count || 0} sectors
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-xl bg-black/20 p-2 text-center">
                    <span className="text-[10px] text-muted-foreground block uppercase font-bold">
                      {currentLang === 'mr' ? 'VRA बचत' : currentLang === 'hi' ? 'VRA बचत' : 'VRA Savings'}
                    </span>
                    <span className="font-bold text-amber-400">
                      ₹{item.money_saved_inr ? item.money_saved_inr.toLocaleString() : 0}
                    </span>
                  </div>
                  <div className="rounded-xl bg-black/20 p-2 text-center">
                    <span className="text-[10px] text-muted-foreground block uppercase font-bold">
                      {currentLang === 'mr' ? 'कीटकनाशक घट' : currentLang === 'hi' ? 'कीटनाशक बचत' : 'Chem Reduction'}
                    </span>
                    <span className="font-bold text-emerald-400">
                      {item.chemical_reduction_pct || 0}%
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-border/40 pt-2 text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(item.created_at).toLocaleDateString()}
                  </span>

                  <button
                    type="button"
                    disabled={deletingId === item.id}
                    onClick={(e) => handleDeleteAcreScan(item.id, e)}
                    className="rounded-lg p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors disabled:opacity-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {/* Modal for Leaf Scan Detail */}
      {selectedLeafScan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fade-in">
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border glass p-6 shadow-2xl space-y-4">
            <button
              type="button"
              onClick={() => setSelectedLeafScan(null)}
              className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3">
              <span className="text-xl">🌿</span>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  {translateCropName(selectedLeafScan.crop, currentLang)} —{' '}
                  {translateDiseaseName(selectedLeafScan.disease, currentLang)}
                </h3>
                <p className="text-xs text-muted-foreground">
                  Scanned on {new Date(selectedLeafScan.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-secondary/30 p-4 space-y-2 text-xs">
              <p>
                <strong>Pathological Symptoms:</strong> {selectedLeafScan.symptoms}
              </p>
              <p>
                <strong>Recommended Treatment:</strong> {selectedLeafScan.treatment}
              </p>
              {selectedLeafScan.organicControl && (
                <p>
                  <strong>Organic Biological Control:</strong> {selectedLeafScan.organicControl}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal for Acre Field Scan Detail */}
      {selectedAcreScan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fade-in">
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border glass p-6 shadow-2xl space-y-4">
            <button
              type="button"
              onClick={() => setSelectedAcreScan(null)}
              className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3">
              <span className="text-xl">🌾</span>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  {selectedAcreScan.plot_name}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {selectedAcreScan.crop} · {selectedAcreScan.total_acreage} Acres · Scanned on{' '}
                  {new Date(selectedAcreScan.created_at).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="rounded-2xl bg-secondary/40 p-3 border border-border">
                <span className="text-[10px] text-muted-foreground uppercase font-bold">Health Score</span>
                <p className="text-xl font-bold text-primary mt-1">{selectedAcreScan.overall_health_score}%</p>
              </div>
              <div className="rounded-2xl bg-secondary/40 p-3 border border-border">
                <span className="text-[10px] text-muted-foreground uppercase font-bold">Hotspots</span>
                <p className="text-xl font-bold text-rose-400 mt-1">{selectedAcreScan.hotspots_count} Sectors</p>
              </div>
              <div className="rounded-2xl bg-secondary/40 p-3 border border-border">
                <span className="text-[10px] text-muted-foreground uppercase font-bold">Money Saved</span>
                <p className="text-xl font-bold text-amber-400 mt-1">
                  ₹{selectedAcreScan.money_saved_inr ? selectedAcreScan.money_saved_inr.toLocaleString() : 0}
                </p>
              </div>
            </div>

            {onNavigate && (
              <button
                type="button"
                onClick={() => {
                  setSelectedAcreScan(null)
                  onNavigate('acre')
                }}
                className="w-full flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3 text-xs font-bold text-white shadow-md hover:bg-emerald-500"
              >
                <Layers className="h-4 w-4" />
                {currentLang === 'mr' ? 'एकर शेत स्कॅनरमध्ये उघडा' : currentLang === 'hi' ? 'एकड़ खेत स्कैनर में खोलें' : 'Open in 2-Acre Field Scanner'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
