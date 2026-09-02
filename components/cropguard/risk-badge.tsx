import { cn } from '@/lib/utils'
import { RISK, type RiskLevel } from '@/lib/cropguard-data'

export function RiskBadge({
  level,
  size = 'md',
  className,
}: {
  level: RiskLevel
  size?: 'sm' | 'md'
  className?: string
}) {
  const r = RISK[level]
  const Icon = r.icon
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-semibold',
        r.soft,
        size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm',
        className,
      )}
    >
      <Icon className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} aria-hidden="true" />
      {r.label}
    </span>
  )
}

/** Segmented meter — communicates severity by fill count + label, not color alone. */
export function RiskMeter({ level }: { level: RiskLevel }) {
  const order: RiskLevel[] = ['low', 'moderate', 'high', 'critical']
  const activeIndex = order.indexOf(level)
  const r = RISK[level]
  return (
    <div>
      <div className="flex items-center gap-1.5" role="img" aria-label={`Risk level ${r.symbol}: ${r.label}`}>
        {order.map((lvl, i) => (
          <span
            key={lvl}
            className={cn(
              'h-2.5 flex-1 rounded-full transition-colors',
              i <= activeIndex ? RISK[lvl].dot : 'bg-muted',
            )}
          />
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between text-xs font-medium text-muted-foreground">
        <span>Low</span>
        <span>Moderate</span>
        <span>High</span>
        <span>Critical</span>
      </div>
    </div>
  )
}
