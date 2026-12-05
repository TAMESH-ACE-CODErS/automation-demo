import { Micro } from '../primitives/Micro'

export function TopNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-obsidian/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 md:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <a
            href="#top"
            className="shrink-0 font-mono text-[0.62rem] uppercase tracking-micro text-muted transition-colors hover:text-ink"
          >
            ← ALL WORK
          </a>
          <span className="hidden h-4 w-px shrink-0 bg-hairline sm:block" />
          <a
            href="#top"
            className="truncate font-mono text-[0.62rem] uppercase tracking-micro text-ink"
          >
            RELAY <span className="text-muted">// OPERATIONS &amp; PAYMENT ENGINE</span>
          </a>
        </div>
        <div className="flex shrink-0 items-center gap-6">
          <div className="hidden items-center gap-4 xl:flex">
            <Micro className="text-muted">CONCEPT 2026</Micro>
            <span className="h-3 w-px bg-hairline" />
            <Micro className="text-muted">CUSTOM SOFTWARE / AUTOMATION / INTEGRATIONS</Micro>
          </div>
          <a
            href="#builders"
            className="group inline-flex items-center gap-2 rounded-full border border-ink bg-ink px-4 py-2 font-mono text-[0.58rem] uppercase leading-none tracking-micro text-obsidian transition-colors hover:bg-obsidian hover:text-ink"
          >
            <span className="hidden sm:inline">BOOK ARCHITECTURE AUDIT</span>
            <span className="sm:hidden">AUDIT</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </header>
  )
}
