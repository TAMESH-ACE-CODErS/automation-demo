import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Footer } from './components/layout/Footer'
import { TopBar } from './components/layout/TopBar'
import { CursorGlow } from './components/primitives/CursorGlow'
import { usePathname } from './lib/router'
import { AutomationsPage } from './pages/AutomationsPage'
import { CalculatorPage } from './pages/CalculatorPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { LedgerPage } from './pages/LedgerPage'
import { WorkflowPage } from './pages/WorkflowPage'
import { LedgerProvider } from './state/LedgerProvider'

const routes = {
  '/': HomePage,
  '/workflow': WorkflowPage,
  '/automations': AutomationsPage,
  '/ledger': LedgerPage,
  '/calculator': CalculatorPage,
  '/contact': ContactPage,
} as const

const titles: Record<string, string> = {
  '/': 'Relay — Order, Inquiry & Payment Reconciliation',
  '/workflow': 'Workflow — Relay',
  '/automations': 'Automations — Relay',
  '/ledger': 'Ledger — Relay',
  '/calculator': 'Calculator — Relay',
  '/contact': 'Contact — Relay',
}

const routeOrder = ['/', '/workflow', '/automations', '/ledger', '/calculator', '/contact']

export default function App() {
  const pathname = usePathname()
  const Page = routes[pathname as keyof typeof routes] ?? HomePage
  const previousPath = useRef(pathname)
  const direction =
    routeOrder.indexOf(pathname) >= routeOrder.indexOf(previousPath.current) ? 1 : -1

  useEffect(() => {
    previousPath.current = pathname
    document.title = titles[pathname] ?? titles['/']
  }, [pathname])

  return (
    <LedgerProvider>
      <div id="top" className="relative min-h-screen bg-background">
        <CursorGlow />
        <TopBar />
        <motion.main
          key={pathname}
          initial={{ opacity: 0, x: direction * 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 34 }}
        >
          <Page />
        </motion.main>
        <Footer />
      </div>
    </LedgerProvider>
  )
}
