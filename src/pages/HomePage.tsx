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
    to: '/ledger',
    title: 'Ledger',
    body: 'A live exception queue. Filter, inspect, approve, remind, record payment.',
  },
  {
    to: '/calculator',
    title: 'Calculator',
    body: 'Model orders, ticket value and leak rate against cash surfaced and conversion lift.',
  },
]

export function HomePage() {
  return (
    <>
      <Hero />
      <Context />
      <section className="border-t border-rule">
        <div className="mx-auto max-w-[1280px] px-5 py-12 md:px-8 md:py-16">
          <div className="grid divide-y divide-border border-y border-border md:grid-cols-3 md:divide-x md:divide-y-0">
            {modules.map((module) => (
              <Link
                key={module.to}
                to={module.to}
                className="group py-6 transition-colors duration-150 hover:bg-muted/40 md:px-6 md:first:pl-0 md:last:pr-0"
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
