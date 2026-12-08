import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Link, usePathname } from '@/lib/router'
import { EASE, FAST } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { BrandMark } from '../primitives/BrandMark'
import { Button } from '@/components/ui/button'

const anchors = [
  { label: 'Workflow', to: '/workflow' },
  { label: 'Automations', to: '/automations' },
  { label: 'Ledger', to: '/ledger' },
  { label: 'Calculator', to: '/calculator' },
  { label: 'Contact', to: '/contact' },
]

export function TopBar() {
  const pathname = usePathname()
  const [hovered, setHovered] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-4 px-5 md:px-8">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="group flex min-w-0 items-center gap-2.5"
        >
          <BrandMark className="h-5 w-5 shrink-0 text-graphite" />
          <span className="shrink-0 font-display text-[0.95rem] tracking-tight text-ink">Relay</span>
        </Link>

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

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
            <Link to="/ledger">Open ledger</Link>
          </Button>
          <Button asChild size="sm">
            <Link to="/contact">Request Walkthrough</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
          </Button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen ? (
          <motion.nav
            key="menu"
            aria-label="Pages"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="overflow-hidden border-t border-border bg-background shadow-float lg:hidden"
          >
            <div className="mx-auto max-w-[1280px] px-5 py-2 md:px-8">
              {anchors.map((anchor) => (
                <Link
                  key={anchor.to}
                  to={anchor.to}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    'block border-b border-border py-2.5 text-sm last:border-b-0',
                    pathname === anchor.to ? 'text-ink' : 'text-foreground/70',
                  )}
                >
                  {anchor.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
