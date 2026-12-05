import { BrandMark } from '../primitives/BrandMark'

const anchors = [
  { label: 'Flow', href: '#flow' },
  { label: 'Ledger', href: '#ledger' },
  { label: 'ROI', href: '#roi' },
  { label: 'Contact', href: '#contact' },
]

export function TopBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-5 md:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-2.5">
          <BrandMark className="h-5 w-5 shrink-0 text-graphite" />
          <span className="shrink-0 text-[0.95rem] tracking-tight text-ink">Relay</span>
          <span className="hidden text-graphite/30 sm:inline" aria-hidden="true">
            /
          </span>
          <span className="hidden truncate font-mono text-[0.58rem] uppercase tracking-micro text-graphite/60 sm:inline">
            Operations &amp; Payment Ledger
          </span>
        </a>

        <div className="flex shrink-0 items-center gap-6">
          <nav aria-label="Sections" className="hidden items-center gap-5 lg:flex">
            {anchors.map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="font-mono text-[0.58rem] uppercase tracking-micro text-graphite/60 transition-colors hover:text-graphite"
              >
                {anchor.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-accent bg-accent px-4 py-2.5 font-mono text-[0.56rem] uppercase leading-none tracking-micro text-white transition-colors hover:bg-paper hover:text-accent"
          >
            Request Walkthrough
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </header>
  )
}
