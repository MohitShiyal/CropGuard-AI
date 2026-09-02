import { Camera, Cpu, Sprout } from 'lucide-react'

const STEPS = [
  {
    icon: Camera,
    step: 'Step 1',
    title: 'Capture the leaf',
    body: 'Take a photo or upload one from your gallery. A single clear leaf is all it takes.',
  },
  {
    icon: Cpu,
    step: 'Step 2',
    title: 'AI analyzes it',
    body: 'The model identifies the crop, detects disease or pests, and scores the severity.',
  },
  {
    icon: Sprout,
    step: 'Step 3',
    title: 'Act with confidence',
    body: 'Get a clear risk level plus the exact steps to treat and prevent the problem.',
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            How it works
          </span>
          <h2 className="mt-4 text-balance font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            From photo to plan in three steps
          </h2>
        </div>

        <div className="relative mt-14">
          {/* Connector line */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent md:block"
          />
          <ol className="grid gap-8 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, step, title, body }) => (
              <li key={title} className="relative flex flex-col items-center text-center">
                <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-card text-primary glow-primary">
                  <Icon className="h-8 w-8" aria-hidden="true" />
                </span>
                <span className="mt-5 text-xs font-semibold uppercase tracking-widest text-primary">
                  {step}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold">{title}</h3>
                <p className="mt-2 max-w-xs leading-relaxed text-muted-foreground">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
