'use client'

import React from 'react'
import { ScannerDemo } from '@/components-v0/cropguard/web/scanner-demo'

interface ScannerViewProps {
  onNavigate?: (tab: 'dashboard' | 'analyze' | 'chat' | 'history') => void
}

export function ScannerView({ onNavigate }: ScannerViewProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 animate-fade-in">
      <ScannerDemo onScanSaved={() => onNavigate && onNavigate('history')} />
    </div>
  )
}
