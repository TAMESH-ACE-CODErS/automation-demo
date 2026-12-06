import { BrandMark } from '../primitives/BrandMark'
import { Button } from '@/components/ui/button'

const anchors = [
  { label: 'Workflow', href: '#workflow' },
  { label: 'Ledger', href: '#workbench' },
  { label: 'ROI', href: '#roi' },
  { label: 'Scope', href: '#scope' },
]

export function TopBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-4 px-5 md:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-2.5">
          <BrandMark className="h-5 w-5 shrink-0 text-graphite" />
          <span className="shrink-0 text-[0.95rem] tracking-tight text-ink">Relay</span>
          <span className="hidden text-foreground/30 sm:inline" aria-hidden="true">
            /
          </span>
          <span className="hidden truncate font-mono text-[0.58rem] uppercase tracking-micro text-foreground/60 sm:inline">
            Operations &amp; Payments
          </span>
        </a>

        <div className="flex shrink-0 items-center gap-5">
          <nav aria-label="Sections" className="hidden items-center gap-5 lg:flex">
            {anchors.map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="font-mono text-[0.58rem] uppercase tracking-micro text-foreground/70 transition-colors duration-150 hover:text-foreground"
              >
                {anchor.label}
              </a>
            ))}
          </nav>
          <Button asChild size="sm">
            <a href="#scope">
              Request Walkthrough
              <span aria-hidden="true">→</span>
            </a>
          </Button>
        </div>
      </div>
    </header>
  )
}
