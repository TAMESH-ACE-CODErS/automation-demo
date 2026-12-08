import { motion, useReducedMotion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Link } from '@/lib/router'
import { BASE, EASE, staggerDelay } from '@/lib/motion'
import { CountUp } from '../primitives/CountUp'
import { HeroVisual } from './HeroVisual'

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

        <motion.p
          className="mt-10 max-w-3xl border-t border-border pt-6 text-base leading-relaxed text-foreground/70 md:text-lg"
          {...rise(2)}
        >
          Teams surface <CountUp to={1.45} format={(value) => `₹${value.toFixed(2)}L`} /> a month in
          delayed dues, settle <CountUp to={2.4} format={(value) => `${value.toFixed(1)}x`} />{' '}
          faster, and keep <CountUp to={99.4} format={(value) => `${value.toFixed(1)}%`} /> of orders
          matched to their invoices.
        </motion.p>
      </div>
    </section>
  )
}
