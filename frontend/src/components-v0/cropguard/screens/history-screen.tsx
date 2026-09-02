'use client'

import { useState } from 'react'
import { Camera, ChevronRight, Trash2, History as HistoryIcon } from 'lucide-react'
import { RISK, formatDateTime, type Scan } from '@/lib/cropguard-data'
import { ScreenHeader } from '../screen-header'
import { useLanguage } from '@/context/LanguageContext'
import { LanguageToggle } from '../components/language-toggle'

export function HistoryScreen({
  history,
  onOpen,
  onClear,
  onScan,
}: {
  history: Scan[]
  onOpen: (scan: Scan) => void
  onClear: () => void
  onScan: () => void
}) {
  const { t } = useLanguage()
  const [confirm, setConfirm] = useState(false)

  return (
    <div className="pb-6">
      <div className="flex items-center justify-between pr-4">
        <div className="flex-1">
          <ScreenHeader
            title={t('historyTitle')}
            subtitle={
              history.length > 0
                ? `${history.length} ${t('cropsScannedSoFar')}`
                : t('noScansYet')
            }
            action={
              history.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setConfirm(true)}
                  className="flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-risk-critical transition-colors hover:bg-risk-critical-soft"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  {t('clearHistoryBtn')}
                </button>
              ) : undefined
            }
          />
        </div>
        <div className="mt-3">
          <LanguageToggle />
        </div>
      </div>

      {history.length === 0 ? (
        <EmptyState onScan={onScan} />
      ) : (
        <div className="px-5 pt-4">
          {/* Summary */}
          <div className="mb-4 flex items-center gap-3 rounded-2xl bg-secondary p-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <HistoryIcon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-2xl font-extrabold leading-none">{history.length}</p>
              <p className="text-xs text-muted-foreground">{t('cropsScannedSoFar')}</p>
            </div>
          </div>

          <ul className="space-y-2.5">
            {history.map((scan) => {
              const r = RISK[scan.risk]
              const RiskIcon = r.icon
              return (
                <li key={scan.id}>
                  <button
                    type="button"
                    onClick={() => onOpen(scan)}
                    className="flex w-full items-center gap-3 rounded-2xl border border-border bg-card p-3 text-left transition-colors hover:bg-secondary"
                  >
                    <img
                      src={scan.image || '/placeholder.svg'}
                      alt={`${scan.crop} leaf`}
                      width={64}
                      height={64}
                      className="h-16 w-16 flex-shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">
                        {scan.crop} · {scan.disease}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {formatDateTime(scan.createdAt)}
                      </p>
                      <div className="mt-1.5 flex items-center gap-3 text-xs">
                        <span className={`inline-flex items-center gap-1 font-semibold ${r.text}`}>
                          <RiskIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          {r.label.replace(' Risk', '')}
                        </span>
                        <span className="text-muted-foreground">{t('riskScore')} {scan.riskScore}</span>
                        <span className="text-muted-foreground">{scan.confidence}%</span>
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      {/* Clear confirmation */}
      {confirm && (
        <div className="fixed inset-0 z-40 flex items-end justify-center bg-foreground/40 p-4 backdrop-blur-sm sm:items-center">
          <div className="w-full max-w-sm rounded-3xl bg-card p-6 shadow-xl">
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-risk-critical-soft text-risk-critical">
              <Trash2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="font-display text-lg font-bold">{t('clearAllHistoryTitle')}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {t('clearAllHistoryDesc')}
            </p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setConfirm(false)}
                className="min-h-12 flex-1 rounded-2xl border border-border bg-card text-sm font-semibold transition-colors hover:bg-secondary"
              >
                {t('keepBtn')}
              </button>
              <button
                type="button"
                onClick={() => {
                  onClear()
                  setConfirm(false)
                }}
                className="min-h-12 flex-1 rounded-2xl bg-risk-critical text-sm font-semibold text-risk-critical-foreground transition-transform active:scale-[0.98]"
              >
                {t('clearAllBtn')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function EmptyState({ onScan }: { onScan: () => void }) {
  const { t } = useLanguage()

  return (
    <div className="flex flex-col items-center px-8 pt-20 text-center">
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-accent-foreground">
        <HistoryIcon className="h-9 w-9" aria-hidden="true" />
      </span>
      <h2 className="mt-5 font-display text-xl font-bold">{t('noScansYet')}</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground text-pretty">
        {t('noScansYetDesc')}
      </p>
      <button
        type="button"
        onClick={onScan}
        className="mt-6 flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform active:scale-[0.98]"
      >
        <Camera className="h-5 w-5" aria-hidden="true" />
        {t('scanFirstCropBtn')}
      </button>
    </div>
  )
}
