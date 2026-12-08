import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Footer } from './components/layout/Footer'
import { TopBar } from './components/layout/TopBar'
import { EASE } from './lib/motion'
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

export default function App() {
  const pathname = usePathname()
  const Page = routes[pathname as keyof typeof routes] ?? HomePage

  useEffect(() => {
    document.title = titles[pathname] ?? titles['/']
  }, [pathname])

  return (
    <LedgerProvider>
      <div id="top">
        <TopBar />
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: EASE }}
        >
          <Page />
        </motion.main>
        <Footer />
      </div>
    </LedgerProvider>
  )
}
