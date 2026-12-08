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
      <section className="border-t border-rule">
        <div className="mx-auto max-w-[1280px] px-5 py-12 md:px-8 md:py-16">
          <div className="grid divide-y divide-border border-y border-border lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {modules.map((module) => (
              <Link
                key={module.to}
                to={module.to}
                className="group py-6 transition-colors duration-150 hover:bg-muted/40 lg:px-6 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-lg text-ink">{module.title}</span>
                  <span
                    aria-hidden="true"
                    className="text-foreground/40 transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
                  >
                    →
                  </span>
                </div>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-foreground/70">
                  {module.body}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
