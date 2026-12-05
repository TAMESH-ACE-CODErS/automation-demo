import { Footer } from './components/layout/Footer'
import { TopNav } from './components/layout/TopNav'
import { Artifact } from './components/sections/Artifact'
import { Builders } from './components/sections/Builders'
import { Context } from './components/sections/Context'
import { Exceptions } from './components/sections/Exceptions'
import { Hero } from './components/sections/Hero'
import { IntegrationMap } from './components/sections/IntegrationMap'
import { Pipeline } from './components/sections/Pipeline'
import { RoiSimulator } from './components/sections/RoiSimulator'
import { LedgerProvider } from './state/LedgerProvider'

export default function App() {
  return (
    <LedgerProvider>
      <div id="top">
        <TopNav />
        <main>
          <Hero />
          <Context />
          <Pipeline />
          <IntegrationMap />
          <Artifact />
          <Exceptions />
          <RoiSimulator />
          <Builders />
        </main>
        <Footer />
      </div>
    </LedgerProvider>
  )
}
