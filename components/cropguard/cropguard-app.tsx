'use client'

import { useState, useCallback } from 'react'
import { BottomNav } from './bottom-nav'
import { HomeScreen } from './screens/home-screen'
import { ScanScreen } from './screens/scan-screen'
import { AnalysisScreen } from './screens/analysis-screen'
import { ResultScreen } from './screens/result-screen'
import { HistoryScreen } from './screens/history-screen'
import { RiskGuideScreen } from './screens/risk-guide-screen'
import { SEED_HISTORY, makeSampleScan, type Scan } from '@/lib/cropguard-data'

export type View = 'home' | 'scan' | 'analysis' | 'result' | 'history' | 'risk'

export function CropGuardApp() {
  const [view, setView] = useState<View>('home')
  const [history, setHistory] = useState<Scan[]>(SEED_HISTORY)
  const [pendingImage, setPendingImage] = useState<string | null>(null)
  const [activeScan, setActiveScan] = useState<Scan | null>(null)

  const navigate = useCallback((next: View) => {
    setView(next)
    if (typeof window !== 'undefined') window.scrollTo({ top: 0 })
  }, [])

  // Scan screen -> start analysis with a chosen image
  const startAnalysis = useCallback((image: string) => {
    setPendingImage(image)
    setActiveScan(null)
    navigate('analysis')
  }, [navigate])

  // Analysis finished -> build a result and store it
  const finishAnalysis = useCallback((image: string) => {
    const scan = makeSampleScan(image)
    setActiveScan(scan)
    setHistory((prev) => [scan, ...prev])
    setPendingImage(null)
    navigate('result')
  }, [navigate])

  const viewScan = useCallback((scan: Scan) => {
    setActiveScan(scan)
    navigate('result')
  }, [navigate])

  const clearHistory = useCallback(() => setHistory([]), [])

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
            onDone={() => finishAnalysis(pendingImage)}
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
