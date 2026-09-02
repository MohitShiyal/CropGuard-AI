import { Leaf } from 'lucide-react'

const COLS = [
  { title: 'Product', links: ['Live Demo', 'Features', 'How it works', 'Risk Guide'] },
  { title: 'Crops', links: ['Tomato', 'Wheat', 'Potato', 'More coming'] },
  { title: 'Company', links: ['About', 'Research', 'Contact', 'Privacy'] },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Leaf className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight">
                CropGuard<span className="text-primary"> AI</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              AI-powered crop disease and pest detection, built to help growers protect every
              harvest.
            </p>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#top"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} CropGuard AI. Prototype demo.</p>
          <p>Built for growers, powered by computer vision.</p>
        </div>
      </div>
    </footer>
  )
}
