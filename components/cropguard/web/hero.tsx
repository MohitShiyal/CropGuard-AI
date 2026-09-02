import Image from 'next/image'
import { Sparkles, ScanLine, ShieldCheck, Activity } from 'lucide-react'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      {/* Ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute left-1/2 top-[-10%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/25 blur-[120px] animate-pulse-glow" />
        <div className="absolute right-[8%] top-[30%] h-72 w-72 rounded-full bg-accent/20 blur-[110px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Copy */}
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-border glass px-3.5 py-1.5 text-xs font-semibold text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            AI crop disease &amp; pest detection
          </span>

          <h1 className="mt-6 text-pretty font-display text-5xl font-extrabold leading-[1.02] tracking-tight md:text-6xl lg:text-7xl">
            Catch crop disease <span className="text-gradient">before it spreads.</span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Snap a photo of any leaf and CropGuard AI tells you what&apos;s wrong, how serious it is,
            and exactly what to do — in plain language, in seconds.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#scanner"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95 glow-primary"
            >
              <ScanLine className="h-5 w-5" aria-hidden="true" />
              Try the live scanner
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-full border border-border glass px-6 py-3.5 text-base font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              See how it works
            </a>
          </div>

          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
            {[
              { icon: Activity, v: '40+', l: 'diseases detected' },
              { icon: ShieldCheck, v: '94%', l: 'model accuracy' },
              { icon: ScanLine, v: '3s', l: 'to a result' },
            ].map(({ icon: Icon, v, l }) => (
              <div key={l} className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <dt className="font-display text-2xl font-bold leading-none">{v}</dt>
                  <dd className="mt-1 text-xs text-muted-foreground">{l}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual */}
        <div className="relative animate-fade-up [animation-delay:120ms]">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-border glow-primary">
            <Image
              src="/images/hero-field.png"
              alt="Sunlit farm field being analyzed by CropGuard AI"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 440px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
            {/* Scan sweep */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-primary/40 to-transparent animate-scan" />

            {/* Result chip */}
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-border glass p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Detected</p>
                  <p className="font-display text-lg font-bold">Tomato · Early Blight</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-risk-high-soft px-3 py-1.5 text-sm font-semibold text-risk-high">
                  High · 3/4
                </span>
              </div>
              <div className="mt-3 flex items-center gap-1.5">
                <span className="h-2 flex-1 rounded-full bg-risk-low" />
                <span className="h-2 flex-1 rounded-full bg-risk-moderate" />
                <span className="h-2 flex-1 rounded-full bg-risk-high" />
                <span className="h-2 flex-1 rounded-full bg-muted" />
              </div>
            </div>
          </div>

          {/* Floating confidence card */}
          <div className="absolute -left-4 top-10 hidden rounded-2xl border border-border glass p-3.5 animate-float sm:block">
            <p className="text-xs text-muted-foreground">AI confidence</p>
            <p className="font-display text-2xl font-bold text-primary">92%</p>
          </div>
          {/* Floating leaf tag */}
          <div className="absolute -right-3 top-1/2 hidden rounded-2xl border border-border glass p-3.5 animate-float-slow md:block">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              <p className="text-sm font-semibold">Treatment ready</p>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">3 clear steps to act</p>
          </div>
        </div>
      </div>
    </section>
  )
}
