import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, usePathname } from '@/lib/router'
import { EASE, FAST } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { BrandMark } from '../primitives/BrandMark'
import { Button } from '@/components/ui/button'

const anchors = [
  { label: 'Workflow', to: '/workflow' },
  { label: 'Ledger', to: '/ledger' },
  { label: 'Calculator', to: '/calculator' },
  { label: 'Contact', to: '/contact' },
]

export function TopBar() {
  const pathname = usePathname()
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-4 px-5 md:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-2.5">
          <BrandMark className="h-5 w-5 shrink-0 text-graphite" />
          <span className="shrink-0 font-display text-[0.95rem] tracking-tight text-ink">Relay</span>
        </Link>

        <div className="flex shrink-0 items-center gap-5">
          <nav
            aria-label="Pages"
            className="hidden items-center gap-1 lg:flex"
            onMouseLeave={() => setHovered(null)}
          >
            {anchors.map((anchor) => {
              const active = pathname === anchor.to
              return (
                <Link
                  key={anchor.to}
                  to={anchor.to}
                  aria-current={active ? 'page' : undefined}
                  onMouseEnter={() => setHovered(anchor.to)}
                  className={cn(
                    'relative rounded-md px-2.5 py-1.5 text-sm transition-colors duration-150 active:translate-y-px',
                    active ? 'font-medium text-ink' : 'text-foreground/60 hover:text-foreground',
                  )}
                >
                  {hovered === anchor.to ? (
                    <motion.span
                      layoutId="nav-hover"
                      className="absolute inset-0 rounded-md bg-highlight"
                      transition={{ duration: FAST, ease: EASE }}
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{anchor.label}</span>
                  {active ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-2.5 -bottom-px h-px bg-accent"
                      transition={{ duration: FAST, ease: EASE }}
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              )
            })}
          </nav>
          <Button asChild size="sm">
            <Link to="/contact">Request Walkthrough</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
