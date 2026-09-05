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
} from 'lucide-react'
import { historyApi } from '@/services/api'
import type { HistoryItem } from '@/types/prediction'
import { useLanguage } from '@/context/LanguageContext'
import {
  translateCropName,
  translateDiseaseName,
  translatePrescriptionText,
  translateSeverityBadge,
} from '@/lib/translations'

interface HistoryPageViewProps {
  onNavigate?: (tab: 'dashboard' | 'analyze' | 'chat' | 'history') => void
}

export function HistoryPageView({ onNavigate }: HistoryPageViewProps) {
  const { currentLang, t } = useLanguage()
  const [items, setItems] = useState<HistoryItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedScan, setSelectedScan] = useState<HistoryItem | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const loadHistory = async (query = '') => {
    setIsLoading(true)
    setError(null)
    try {
      const res = await historyApi.getHistory(query)
      setItems(res.items || [])
    } catch (err: any) {
      setError(err.message || 'Failed to load history')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadHistory(search)
  }, [])

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (!window.confirm('Are you sure you want to delete this scan record?')) return

    setDeletingId(id)
    try {
      await historyApi.deleteScan(id)
      setItems((prev) => prev.filter((item) => item.id !== id))
      if (selectedScan?.id === id) setSelectedScan(null)
    } catch (err: any) {
      alert(err.message || 'Failed to delete record')
    } finally {
      setDeletingId(null)
    }
  }

  const handleClearAll = async () => {
    if (!window.confirm('Are you sure you want to clear your entire scan history?')) return

    try {
      await historyApi.clearAll()
      setItems([])
      setSelectedScan(null)
    } catch (err: any) {
      alert(err.message || 'Failed to clear history')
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

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 animate-fade-in space-y-6">
      {/* Top Header Card */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-border glass p-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <History className="h-6 w-6" />
          </span>
          <div>
            <h2 className="font-display text-2xl font-extrabold text-foreground">Cloud Scan History</h2>
            <p className="text-xs text-muted-foreground">
              {items.length} private diagnosis records stored securely in your farm account
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {items.length > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:border-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear All
            </button>
          )}
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('analyze')}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-90"
            >
              <ScanLine className="h-3.5 w-3.5" />
              Scan New Leaf
            </button>
          )}
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            loadHistory(e.target.value)
          }}
          placeholder="Search history by crop or disease name..."
          className="w-full rounded-2xl border border-border bg-card/60 py-3 pl-11 pr-4 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
        />
      </div>

      {/* Grid of Scans */}
      {isLoading ? (
        <div className="flex h-64 flex-col items-center justify-center gap-3 text-muted-foreground">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm">Loading private scan history...</p>
        </div>
      ) : error ? (
        <div className="flex h-64 flex-col items-center justify-center gap-3 text-destructive">
          <AlertTriangle className="h-8 w-8" />
          <p className="text-sm">{error}</p>
        </div>
      ) : items.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center gap-4 text-center rounded-3xl border border-border glass p-8">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-muted-foreground">
            <Leaf className="h-8 w-8 opacity-40" />
          </div>
          <div>
            <p className="font-semibold text-foreground">No scan records found</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Upload and analyze a crop leaf in the Crop Analysis tab to save diagnosis records.
            </p>
          </div>
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('analyze')}
              className="rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-90"
            >
              Scan a Crop Now
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((scan) => {
            const dateStr = new Date(scan.createdAt).toLocaleDateString(undefined, {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })

            return (
              <div
                key={scan.id}
                onClick={() => setSelectedScan(scan)}
                className="group relative cursor-pointer overflow-hidden rounded-3xl border border-border bg-card/60 p-4 transition-all hover:border-primary/50 hover:bg-secondary/40 hover:shadow-xl"
              >
                <div className="relative mb-3 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-secondary">
                  <img
                    src={scan.image.startsWith('/') ? scan.image : `http://localhost:8000${scan.image}`}
                    alt={scan.disease}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute right-2.5 top-2.5">{getRiskBadge(scan.risk)}</div>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {translateCropName(scan.crop, currentLang)}
                    </p>
                    <h4 className="font-display text-base font-bold text-foreground">
                      {translateDiseaseName(scan.disease, currentLang)}
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleDelete(scan.id, e)}
                    disabled={deletingId === scan.id}
                    className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                  >
                    {deletingId === scan.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-border/40 pt-2.5 text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {dateStr}
                  </span>
                  <span className="font-semibold text-primary">{Math.round(scan.confidence)}% AI Confidence</span>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Detail Modal */}
      {selectedScan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-fade-in">
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border glass p-6 md:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedScan(null)}
              className="absolute right-5 top-5 rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr]">
              <div className="overflow-hidden rounded-2xl border border-border bg-secondary">
                <img
                  src={selectedScan.image.startsWith('/') ? selectedScan.image : `http://localhost:8000${selectedScan.image}`}
                  alt={selectedScan.disease}
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {translateCropName(selectedScan.crop, currentLang)}
                  </p>
                  {getRiskBadge(selectedScan.risk)}
                </div>

                <h3 className="mt-1 font-display text-2xl font-extrabold text-foreground">
                  {translateDiseaseName(selectedScan.disease, currentLang)}
                </h3>

                <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-xl border border-border bg-secondary/50 p-2.5">
                    <span className="text-muted-foreground">Severity</span>
                    <p className="font-semibold text-foreground">{translateSeverityBadge(selectedScan.severity, currentLang)}</p>
                  </div>
                  <div className="rounded-xl border border-border bg-secondary/50 p-2.5">
                    <span className="text-muted-foreground">Confidence</span>
                    <p className="font-semibold text-primary">{Math.round(selectedScan.confidence)}%</p>
                  </div>
                </div>

                {selectedScan.symptoms && (
                  <div className="mt-4">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Symptoms Detected
                    </h5>
                    <p className="mt-1 text-xs text-foreground leading-relaxed">
                      {selectedScan.symptoms}
                    </p>
                  </div>
                )}

                {selectedScan.treatment && (
                  <div className="mt-3">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-primary">
                      Recommended Action
                    </h5>
                    <p className="mt-1 text-xs text-foreground leading-relaxed">
                      {translatePrescriptionText(selectedScan.treatment, currentLang)}
                    </p>
                  </div>
                )}

                {selectedScan.organicControl && (
                  <div className="mt-3">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                      Organic Bio-Control
                    </h5>
                    <p className="mt-1 text-xs text-foreground leading-relaxed">
                      {translatePrescriptionText(selectedScan.organicControl, currentLang)}
                    </p>
                  </div>
                )}

                {selectedScan.prevention && (
                  <div className="mt-3">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Prevention Protocols
                    </h5>
                    <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                      {translatePrescriptionText(selectedScan.prevention, currentLang)}
                    </p>
                  </div>
                )}

                {selectedScan.recovery && (
                  <div className="mt-3">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Recovery & Regrowth
                    </h5>
                    <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                      {selectedScan.recovery}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Farmer-Friendly Crop Impact & Action Section */}
            <div className="mt-6 border-t border-border/60 pt-4">
              <CropImpactActionSection
                crop={selectedScan.crop}
                disease={selectedScan.disease}
                confidence={selectedScan.confidence}
                severity={selectedScan.severity}
                affectedArea={selectedScan.affectedArea}
                risk={selectedScan.risk as any}
                actions={selectedScan.treatment ? [selectedScan.treatment] : []}
                organicControl={selectedScan.organicControl}
                prevention={selectedScan.prevention ? [selectedScan.prevention] : []}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
