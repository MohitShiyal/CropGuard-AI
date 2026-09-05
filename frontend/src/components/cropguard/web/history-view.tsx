'use client'

import React, { useState, useEffect } from 'react'
import {
  X,
  History,
  Trash2,
  Search,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Flame,
  ShieldCheck,
  Loader2,
  Leaf,
  Activity,
  Sparkles,
} from 'lucide-react'
import { historyApi } from '@/services/api'
import type { HistoryItem } from '@/types/prediction'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/context/LanguageContext'
import {
  translateCropName,
  translateDiseaseName,
  translatePrescriptionText,
  translateSeverityBadge,
} from '@/lib/translations'
import { cn } from '@/lib/utils'

interface HistoryViewProps {
  isOpen: boolean
  onClose: () => void
  onScanNew?: () => void
}

export function HistoryView({ isOpen, onClose, onScanNew }: HistoryViewProps) {
  const { isAuthenticated } = useAuth()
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
    if (isOpen && isAuthenticated) {
      loadHistory(search)
    }
  }, [isOpen, isAuthenticated])

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (!window.confirm(t('confirmDeleteScan', 'Are you sure you want to delete this scan record?'))) return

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
    if (!window.confirm(t('confirmClearAll', 'Are you sure you want to clear your entire scan history?'))) return

    try {
      await historyApi.clearAll()
      setItems([])
      setSelectedScan(null)
    } catch (err: any) {
      alert(err.message || 'Failed to clear history')
    }
  }

  if (!isOpen) return null

  const getRiskBadge = (risk: string) => {
    const r = risk.toLowerCase()
    if (r === 'critical' || r === 'high') {
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-destructive/30 bg-destructive/10 px-2 py-0.5 text-xs font-semibold text-destructive">
          <ShieldAlert className="h-3 w-3" />
          {t('riskHigh', 'High Risk')}
        </span>
      )
    }
    if (r === 'moderate' || r === 'medium') {
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-2 py-0.5 text-xs font-semibold text-yellow-500">
          <AlertTriangle className="h-3 w-3" />
          {t('riskModerate', 'Moderate')}
        </span>
      )
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
        <ShieldCheck className="h-3 w-3" />
        {t('riskLow', 'Low Risk')}
      </span>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-fade-in">
      <div className="relative flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-border glass shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/60 px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <History className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-xl font-bold">{t('navHistory', 'Scan History')}</h3>
              <p className="text-xs text-muted-foreground">
                {items.length} {t('recordsSaved', 'records saved in your private cloud account')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {t('clearHistoryBtn', 'Clear All')}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="border-b border-border/40 bg-card/40 px-6 py-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                loadHistory(e.target.value)
              }}
              placeholder={t('searchHistoryPlaceholder', 'Search by crop or disease name...')}
              className="w-full rounded-xl border border-border bg-secondary/50 py-2 pl-10 pr-4 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        {/* Content List */}
        <div className="flex-1 overflow-y-auto p-6">
          {isLoading ? (
            <div className="flex h-64 flex-col items-center justify-center gap-3 text-muted-foreground">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-sm">{t('loadingHistory', 'Retrieving scan history...')}</p>
            </div>
          ) : error ? (
            <div className="flex h-64 flex-col items-center justify-center gap-3 text-destructive">
              <AlertTriangle className="h-8 w-8" />
              <p className="text-sm">{error}</p>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center gap-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-muted-foreground">
                <Leaf className="h-8 w-8 opacity-40" />
              </div>
              <div>
                <p className="font-semibold text-foreground">{t('noScansFound', 'No scan records found')}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t('noScansSub', 'Upload and analyze a crop leaf to save diagnosis records here.')}
                </p>
              </div>
              {onScanNew && (
                <button
                  type="button"
                  onClick={() => {
                    onClose()
                    onScanNew()
                  }}
                  className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-90"
                >
                  {t('scanACropBtn', 'Scan a Crop Now')}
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
                    className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-card/60 p-4 transition-all hover:border-primary/50 hover:bg-secondary/40 hover:shadow-lg"
                  >
                    <div className="relative mb-3 aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-secondary">
                      <img
                        src={scan.image.startsWith('/') ? scan.image : `http://localhost:8000${scan.image}`}
                        alt={scan.disease}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute right-2 top-2">{getRiskBadge(scan.risk)}</div>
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
                        className="rounded-lg p-1 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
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
                      <span className="font-semibold text-primary">{Math.round(scan.confidence)}% {t('aiConfidence', 'Confidence')}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedScan && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-fade-in">
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border glass p-6 md:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedScan(null)}
              className="absolute right-5 top-5 rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr]">
              <div className="overflow-hidden rounded-2xl border border-border">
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
                    <span className="text-muted-foreground">{t('severityLabel', 'Severity')}</span>
                    <p className="font-semibold text-foreground">{translateSeverityBadge(selectedScan.severity, currentLang)}</p>
                  </div>
                  <div className="rounded-xl border border-border bg-secondary/50 p-2.5">
                    <span className="text-muted-foreground">{t('aiConfidence', 'Confidence')}</span>
                    <p className="font-semibold text-primary">{Math.round(selectedScan.confidence)}%</p>
                  </div>
                </div>

                {selectedScan.symptoms && (
                  <div className="mt-4">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      {t('symptomsDetected', 'Symptoms Detected')}
                    </h5>
                    <p className="mt-1 text-xs text-foreground leading-relaxed">
                      {selectedScan.symptoms}
                    </p>
                  </div>
                )}

                {selectedScan.treatment && (
                  <div className="mt-3">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-primary">
                      {t('whatToDoNow', 'Recommended Action')}
                    </h5>
                    <p className="mt-1 text-xs text-foreground leading-relaxed">
                      {translatePrescriptionText(selectedScan.treatment, currentLang)}
                    </p>
                  </div>
                )}

                {selectedScan.organicControl && (
                  <div className="mt-3">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                      {t('organicBioControl', 'Organic Bio-Control')}
                    </h5>
                    <p className="mt-1 text-xs text-foreground leading-relaxed">
                      {translatePrescriptionText(selectedScan.organicControl, currentLang)}
                    </p>
                  </div>
                )}

                {selectedScan.prevention && (
                  <div className="mt-3">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      {t('preventionProtocols', 'Prevention Steps')}
                    </h5>
                    <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                      {translatePrescriptionText(selectedScan.prevention, currentLang)}
                    </p>
                  </div>
                )}

                {selectedScan.recovery && (
                  <div className="mt-3">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      {t('recoveryRegrowth', 'Recovery & Regrowth')}
                    </h5>
                    <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                      {selectedScan.recovery}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
