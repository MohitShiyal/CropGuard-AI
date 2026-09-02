'use client'

import { useState, useCallback, useEffect } from 'react'
import { BottomNav } from './bottom-nav'
import { HomeScreen } from './screens/home-screen'
import { ScanScreen } from './screens/scan-screen'
import { AnalysisScreen } from './screens/analysis-screen'
import { ResultScreen } from './screens/result-screen'
import { HistoryScreen } from './screens/history-screen'
import { RiskGuideScreen } from './screens/risk-guide-screen'
import { type Scan, type RiskLevel } from '@/lib/cropguard-data'
import type { PredictionResponse } from '@/types/prediction'

export type View = 'home' | 'scan' | 'analysis' | 'result' | 'history' | 'risk'

const STORAGE_KEY = 'cropguard_scan_history'

export function CropGuardApp() {
  const [view, setView] = useState<View>('home')
  const [history, setHistory] = useState<Scan[]>(() => {
    if (typeof window === 'undefined') return []
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [pendingFile, setPendingFile] = useState<File | Blob | null>(null)
  const [pendingImage, setPendingImage] = useState<string | null>(null)
  const [pendingCrop, setPendingCrop] = useState<string>('Tomato')
  const [activeScan, setActiveScan] = useState<Scan | null>(null)

  const navigate = useCallback((next: View) => {
    setView(next)
    if (typeof window !== 'undefined') window.scrollTo({ top: 0 })
  }, [])

  // Scan screen -> start analysis with chosen file and crop
  const startAnalysis = useCallback((file: File | Blob, previewUrl: string, crop: string) => {
    setPendingFile(file)
    setPendingImage(previewUrl)
    setPendingCrop(crop)
    setActiveScan(null)
    navigate('analysis')
  }, [navigate])

  // Live API analysis succeeded -> build real Scan record and persist to localStorage
  const handleAnalysisSuccess = useCallback((apiResult: PredictionResponse, previewUrl: string) => {
    const rawRisk = (apiResult.risk.level || 'low').toLowerCase()
    const riskLvl: RiskLevel =
      rawRisk === 'critical'
        ? 'critical'
        : rawRisk === 'high'
        ? 'high'
        : rawRisk === 'moderate' || rawRisk === 'medium'
        ? 'moderate'
        : 'low'

    const confVal =
      typeof apiResult.prediction.confidence === 'number'
        ? apiResult.prediction.confidence
        : parseFloat(apiResult.prediction.confidence) || 95.0

    const scanRecord: Scan = {
      id: apiResult.scan_id || `CG-${Date.now().toString(36).toUpperCase()}`,
      crop: apiResult.prediction.crop,
      disease: apiResult.prediction.disease,
      healthy: apiResult.prediction.disease.toLowerCase().includes('healthy'),
      confidence: Math.round(confVal),
      risk: riskLvl,
      riskScore: apiResult.risk.score,
      severity: `${apiResult.severity.level} severity (${apiResult.severity.affected_area_percent}% affected)`,
      affectedArea: Math.round(apiResult.severity.affected_area_percent),
      image: previewUrl,
      createdAt: Date.now(),
      actions: Array.isArray(apiResult.recommendation.immediate_action)
        ? apiResult.recommendation.immediate_action
        : [apiResult.recommendation.immediate_action],
      prevention: Array.isArray(apiResult.recommendation.prevention)
        ? apiResult.recommendation.prevention
        : [apiResult.recommendation.prevention],
    }

    setActiveScan(scanRecord)
    setHistory((prev) => {
      const updated = [scanRecord, ...prev.filter((s) => s.id !== scanRecord.id)]
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      } catch (e) {
        console.warn('Failed to save scan history to localStorage:', e)
      }
      return updated
    })

    setPendingFile(null)
    setPendingImage(null)
    navigate('result')
  }, [navigate])

  const viewScan = useCallback((scan: Scan) => {
    setActiveScan(scan)
    navigate('result')
  }, [navigate])

  const clearHistory = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch (e) {
      console.warn('Failed to remove history from localStorage:', e)
    }
    setHistory([])
  }, [])

  const latest = history[0] ?? null

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-background lg:max-w-md">
      <div className={view === 'analysis' ? 'flex-1' : 'flex-1 pb-4'}>
        {view === 'home' && (
          <HomeScreen
            latest={latest}
            recent={history.slice(0, 3)}
            onScan={() => navigate('scan')}
            onOpenScan={viewScan}
            onViewHistory={() => navigate('history')}
            onViewRisk={() => navigate('risk')}
          />
        )}
        {view === 'scan' && (
          <ScanScreen onBack={() => navigate('home')} onAnalyze={startAnalysis} />
        )}
        {view === 'analysis' && pendingImage && (
          <AnalysisScreen
            image={pendingImage}
            file={pendingFile}
            crop={pendingCrop}
            onSuccess={handleAnalysisSuccess}
            onCancel={() => navigate('scan')}
          />
        )}
        {view === 'result' && activeScan && (
          <ResultScreen
            scan={activeScan}
            onScanAnother={() => navigate('scan')}
            onViewRisk={() => navigate('risk')}
            onBack={() => navigate('home')}
          />
        )}
        {view === 'history' && (
          <HistoryScreen
            history={history}
            onOpen={viewScan}
            onClear={clearHistory}
            onScan={() => navigate('scan')}
          />
        )}
        {view === 'risk' && <RiskGuideScreen onBack={() => navigate('home')} />}
      </div>

      {/* Hide nav during the immersive analysis step */}
      {view !== 'analysis' && <BottomNav active={view} onNavigate={navigate} />}
    </div>
  )
}

