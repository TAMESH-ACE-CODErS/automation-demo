import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'
import { Link, usePathname } from '@/lib/router'
import { EASE } from '@/lib/motion'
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

const spring = { type: 'spring', stiffness: 420, damping: 32 } as const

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
          <BrandMark className="h-5 w-5 shrink-0 text-foreground" />
          <span className="shrink-0 font-display text-[0.95rem] tracking-tight text-foreground">Relay</span>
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
                  active ? 'font-medium text-foreground' : 'text-foreground/60 hover:text-foreground',
                )}
              >
                {hovered === anchor.to ? (
                  <motion.span
                    layoutId="nav-hover"
                    className="absolute inset-0 rounded-md bg-highlight"
                    transition={spring}
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10">{anchor.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="group hidden md:inline-flex">
            <Link to="/ledger" aria-label="Open ledger">
              <BookOpen className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-[max-width,opacity] duration-200 group-hover:max-w-[90px] group-hover:opacity-100 group-focus-visible:max-w-[90px] group-focus-visible:opacity-100">
                Open ledger
              </span>
            </Link>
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
            <span className="relative block h-3 w-4" aria-hidden="true">
              <motion.span
                className="absolute left-0 top-0 block h-px w-4 bg-current"
                animate={{ y: menuOpen ? 5.5 : 0, rotate: menuOpen ? 45 : 0 }}
                transition={spring}
              />
              <motion.span
                className="absolute left-0 top-[5.5px] block h-px w-4 bg-current"
                animate={{ opacity: menuOpen ? 0 : 1 }}
                transition={{ duration: 0.12 }}
              />
              <motion.span
                className="absolute left-0 top-[11px] block h-px w-4 bg-current"
                animate={{ y: menuOpen ? -5.5 : 0, rotate: menuOpen ? -45 : 0 }}
                transition={spring}
              />
            </span>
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
                    pathname === anchor.to ? 'text-foreground' : 'text-foreground/70',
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
