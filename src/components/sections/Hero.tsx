import { motion, useReducedMotion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Link } from '@/lib/router'
import { BASE, EASE, staggerDelay } from '@/lib/motion'
import { HeroVisual } from './HeroVisual'

const metrics = [
  { value: '₹1.45L', suffix: '/ mo', label: 'Delayed or leaked dues surfaced' },
  { value: '2.4x', suffix: '', label: 'Faster settlement cycle' },
  { value: '99.4%', suffix: '', label: 'Ledger match rate' },
]

export function Hero() {
  const reduceMotion = useReducedMotion()

  const rise = (index: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 6 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: BASE, ease: EASE, ...staggerDelay(index) },
        }

  return (
    <section id="top" className="relative">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="grid items-start gap-10 pt-14 md:pt-20 lg:grid-cols-12 lg:gap-10">
          <motion.div className="lg:col-span-7" {...rise(0)}>
            <h1 className="max-w-2xl text-[clamp(2.4rem,4.6vw,4rem)] font-medium leading-[1.04] tracking-[-0.045em] text-ink">
              One ledger from order to payment.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/80 md:text-lg">
              Automated inquiry capture, invoice reconciliation and payment recovery in one flow.
              Recover delayed dues and shorten the quote-to-payment cycle without another
              dashboard.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild>
                <Link to="/ledger">Open live ledger</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/calculator">Open calculator</Link>
              </Button>
            </div>
          </motion.div>

          <motion.div className="relative lg:col-span-5" {...rise(1)}>
            <div
              className="pointer-events-none absolute -inset-8 -z-10 bg-[radial-gradient(50%_50%_at_50%_40%,rgba(30,90,72,0.10),transparent_70%)]"
              aria-hidden="true"
            />
            <div className="overflow-hidden rounded-lg border border-border bg-card shadow-image">
              <HeroVisual />
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-12 grid grid-cols-1 divide-y divide-border border-y border-border md:mt-16 md:grid-cols-3 md:divide-x md:divide-y-0"
          {...rise(2)}
        >
          {metrics.map((metric) => (
            <div key={metric.label} className="py-6 md:px-8 md:py-8 md:first:pl-0 md:last:pr-0">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl tracking-tight text-ink tabular-nums md:text-3xl">
                  {metric.value}
                </span>
                {metric.suffix ? (
                  <span className="text-sm text-foreground/70">{metric.suffix}</span>
                ) : null}
              </div>
              <div className="mt-2 text-sm text-foreground/70">{metric.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
