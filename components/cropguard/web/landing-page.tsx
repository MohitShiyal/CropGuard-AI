import { SiteNav } from '@/components/cropguard/web/site-nav'
import { Hero } from '@/components/cropguard/web/hero'
import { ScannerDemo } from '@/components/cropguard/web/scanner-demo'
import { Features } from '@/components/cropguard/web/features'
import { HowItWorks } from '@/components/cropguard/web/how-it-works'
import { RiskGuide } from '@/components/cropguard/web/risk-guide'
import { CtaBand } from '@/components/cropguard/web/cta-band'
import { SiteFooter } from '@/components/cropguard/web/site-footer'

export function LandingPage() {
  return (
    <div className="relative min-h-dvh overflow-x-clip">
      <SiteNav />
      <main>
        <Hero />
        <ScannerDemo />
        <Features />
        <HowItWorks />
        <RiskGuide />
        <CtaBand />
      </main>
      <SiteFooter />
    </div>
  )
}
