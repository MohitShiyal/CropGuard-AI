import { RISK, type RiskLevel } from '@/lib/cropguard-data'
import { cn } from '@/lib/utils'

const ORDER: RiskLevel[] = ['low', 'moderate', 'high', 'critical']

export function RiskGuide() {
  return (
    <section id="risk" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Risk guide
          </span>
          <h2 className="mt-4 text-balance font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            Four levels, always crystal clear
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Every scan maps to one of four levels — shown with an icon, a label, and a number, so
            it reads instantly even in bright sun.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ORDER.map((lvl, i) => {
            const r = RISK[lvl]
            const Icon = r.icon
            return (
              <div
                key={lvl}
                className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 transition-all hover:-translate-y-1"
              >
                <div className={cn('absolute inset-x-0 top-0 h-1', r.dot)} />
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      'flex h-12 w-12 items-center justify-center rounded-2xl',
                      r.soft,
                    )}
                  >
                    <Icon className={cn('h-6 w-6', r.text)} aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-bold text-muted-foreground">
                    {r.symbol}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{r.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {r.description}
                </p>
                {/* Mini meter */}
                <div className="mt-5 flex items-center gap-1.5" aria-hidden="true">
                  {ORDER.map((seg, si) => (
                    <span
                      key={seg}
                      className={cn(
                        'h-1.5 flex-1 rounded-full',
                        si <= i ? RISK[seg].dot : 'bg-muted',
                      )}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
