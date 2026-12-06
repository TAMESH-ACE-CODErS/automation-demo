import { Footer } from './components/layout/Footer'
import { TopBar } from './components/layout/TopBar'
import { Context } from './components/sections/Context'
import { Engage } from './components/sections/Engage'
import { Hero } from './components/sections/Hero'
import { ImpactCalculator } from './components/sections/ImpactCalculator'
import { Workbench } from './components/sections/Workbench'
import { Workflow } from './components/sections/Workflow'
import { LedgerProvider } from './state/LedgerProvider'

export default function App() {
  return (
    <LedgerProvider>
      <div id="top">
        <TopBar />
        <main>
          <Hero />
          <Context />
          <Workflow />
          <Workbench />
          <ImpactCalculator />
          <Engage />
        </main>
        <Footer />
      </div>
    </LedgerProvider>
  )
}
