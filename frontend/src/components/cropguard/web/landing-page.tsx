import { SiteNav } from './site-nav'
import { Hero } from './hero'
import { ScannerDemo } from './scanner-demo'
import { Features } from './features'
import { HowItWorks } from './how-it-works'
import { RiskGuide } from './risk-guide'
import { CtaBand } from './cta-band'
import { SiteFooter } from './site-footer'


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
