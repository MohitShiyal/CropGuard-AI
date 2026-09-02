import { ScanLine, Gauge, ListChecks, Languages, WifiOff, History } from 'lucide-react'
import { cn } from '@/lib/utils'

const FEATURES = [
  {
    icon: ScanLine,
    title: 'Instant leaf scanning',
    body: 'Point your phone at a leaf and get a diagnosis in seconds — no lab, no waiting.',
    span: 'md:col-span-2',
  },
  {
    icon: Gauge,
    title: 'Clear risk levels',
    body: 'Every result shows a 1–4 risk level with color and label, never color alone.',
  },
  {
    icon: ListChecks,
    title: 'Plain-language actions',
    body: 'Exact steps to treat the problem today, plus how to prevent it next season.',
  },
  {
    icon: WifiOff,
    title: 'Works in the field',
    body: 'Lightweight and fast, built for low-signal areas where farmers actually work.',
    span: 'md:col-span-2',
  },
  {
    icon: Languages,
    title: 'Farmer-friendly',
    body: 'Simple words, big touch targets, and guidance anyone can follow.',
  },
  {
    icon: History,
    title: 'Scan history',
    body: 'Track every scan over time to see whether your crop is getting better.',
  },
]

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Why CropGuard
          </span>
          <h2 className="mt-4 text-balance font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            Everything a grower needs, nothing they don&apos;t
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Built to be genuinely useful at the edge of a field — clear, fast, and honest about
            what it sees.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body, span }) => (
            <div
              key={title}
              className={cn(
                'group relative overflow-hidden rounded-3xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/50',
                span,
              )}
            >
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-2xl opacity-0 transition-opacity group-hover:opacity-100"
              />
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
