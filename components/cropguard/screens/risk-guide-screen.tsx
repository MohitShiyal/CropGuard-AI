'use client'

import { RISK, type RiskLevel } from '@/lib/cropguard-data'
import { ScreenHeader } from '../screen-header'

const GUIDE: Record<
  RiskLevel,
  { meaning: string; action: string; example: string }
> = {
  low: {
    meaning: 'Your crop is healthy. No disease or pest was found.',
    action: 'Keep up your normal care and scan again in a week.',
    example: 'Green, clean leaves with no spots.',
  },
  moderate: {
    meaning: 'Early signs of a problem. It is small but can grow.',
    action: 'Watch closely for 2–3 days and treat if it spreads.',
    example: 'A few spots or slight color change on some leaves.',
  },
  high: {
    meaning: 'The disease is active and spreading across the plant.',
    action: 'Treat today. Remove affected leaves and use the advised spray.',
    example: 'Many spots, wilting, or damage on several leaves.',
  },
  critical: {
    meaning: 'Severe damage that can destroy your crop quickly.',
    action: 'Act now. Remove badly affected plants and treat the rest fast.',
    example: 'Large dark patches, rotting, or fast-spreading damage.',
  },
}

const ORDER: RiskLevel[] = ['low', 'moderate', 'high', 'critical']

export function RiskGuideScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="pb-6">
      <ScreenHeader title="Risk Guide" subtitle="What each risk level means" onBack={onBack} />

      <div className="px-5 pt-4">
        <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
          After each scan, CropGuard AI gives your crop a risk level from Low to Critical. Here is what each one means
          and what to do.
        </p>

        <div className="mt-4 space-y-3">
          {ORDER.map((level) => {
            const r = RISK[level]
            const Icon = r.icon
            const g = GUIDE[level]
            return (
              <section key={level} className="overflow-hidden rounded-3xl border border-border bg-card">
                <div className={`flex items-center gap-3 px-4 py-3.5 ${r.solid}`}>
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-background/25">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-extrabold leading-none">{r.label}</p>
                    <p className="mt-1 text-xs font-medium opacity-85">Level {r.symbol}</p>
                  </div>
                </div>
                <div className="space-y-3 p-4">
                  <GuideRow label="What it means" text={g.meaning} />
                  <GuideRow label="What to do" text={g.action} />
                  <GuideRow label="Looks like" text={g.example} />
                </div>
              </section>
            )
          })}
        </div>

        <div className="mt-5 rounded-2xl bg-secondary p-4">
          <p className="text-sm font-semibold text-secondary-foreground">Remember</p>
          <p className="mt-1 text-sm leading-relaxed text-secondary-foreground/90 text-pretty">
            Color and a label are shown together, so you always know the risk even in bright sunlight. When in doubt,
            scan again with a clearer photo.
          </p>
        </div>
      </div>
    </div>
  )
}

function GuideRow({ label, text }: { label: string; text: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</span>
      <span className="text-sm leading-relaxed text-foreground text-pretty">{text}</span>
    </div>
  )
}
