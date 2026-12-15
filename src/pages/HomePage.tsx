import { Link } from '@/lib/router'
import { Context } from '../components/sections/Context'
import { Hero } from '../components/sections/Hero'

const modules = [
  {
    to: '/workflow',
    title: 'Workflow',
    body: 'Four accountable steps from inquiry to settlement, with the exact moment a person signs off.',
  },
  {
    to: '/automations',
    title: 'Automations',
    body: 'Four rules running the order-to-payment path. Pause one and watch the queue change.',
  },
  {
    to: '/ledger',
    title: 'Ledger',
    body: 'A live exception queue. Filter, inspect, create, edit, approve, remind, record payment.',
  },
  {
    to: '/calculator',
    title: 'Calculator',
    body: 'Set orders, ticket value and leak rate by slider or by hand, and watch the chart respond.',
  },
]

export function HomePage() {
  return (
    <>
      <Hero />
      <Context />
      <section className="border-t border-border">
        <div className="mx-auto max-w-[1280px] px-5 py-12 md:px-8 md:py-16">
          <div className="divide-y divide-border">
            {modules.map((module) => (
              <Link
                key={module.to}
                to={module.to}
                className="group grid gap-1 py-4 transition-colors duration-150 hover:bg-muted/40 sm:grid-cols-[160px_minmax(0,1fr)_auto] sm:items-baseline sm:gap-6 sm:px-2"
              >
                <span className="text-base text-foreground">{module.title}</span>
                <span className="max-w-xl text-sm leading-relaxed text-foreground/70">
                  {module.body}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden text-foreground/40 transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-primary sm:block"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
