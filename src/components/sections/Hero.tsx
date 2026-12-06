import { motion, useReducedMotion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { BASE, EASE, staggerDelay } from '@/lib/motion'
import { Micro } from '../primitives/Micro'

const metrics = [
  { value: '₹1.45L', suffix: '/ mo', label: 'Surfaced or recovered dues per month' },
  { value: '2.4x', suffix: '', label: 'Faster settlement turnaround' },
  { value: '99.4%', suffix: '', label: 'Order, stock & invoice match rate' },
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
        <div className="grid items-start gap-10 pt-12 md:pt-16 lg:grid-cols-12 lg:gap-8">
          <motion.div className="lg:col-span-7" {...rise(0)}>
            <Micro className="text-foreground/60">SYSTEMS &amp; WORKFLOW ENGINEERING</Micro>
            <h1 className="mt-5 max-w-4xl text-[clamp(2.6rem,6vw,5rem)] font-medium leading-[1.02] tracking-[-0.045em] text-ink">
              One ledger from order to payment.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/80 md:text-lg">
              Orders, stock movements, and invoices stay aligned in one place, flagging only the
              exceptions that need a decision.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild>
                <a href="#workbench">
                  Open live ledger <span aria-hidden="true">→</span>
                </a>
              </Button>
              <Button asChild variant="secondary">
                <a href="#roi">Calculate ROI</a>
              </Button>
            </div>
          </motion.div>

          <motion.figure className="lg:col-span-5" {...rise(1)}>
            <div className="border border-border bg-muted/30 p-2">
              <img
                src="/images/ledger-board.png"
                width={1200}
                height={760}
                alt="Relay operations board showing invoice totals, ledger rows, and an exception inspector"
                decoding="async"
                className="block h-auto w-full border border-border bg-background"
              />
              <figcaption className="flex items-center justify-between gap-3 px-1 pt-2">
                <Micro className="text-foreground/50">OPERATIONS / RECONCILIATION BOARD</Micro>
                <Micro className="flex items-center gap-1.5 text-accent">
                  <span className="h-1 w-1 bg-accent" aria-hidden="true" /> LIVE
                </Micro>
              </figcaption>
            </div>
          </motion.figure>
        </div>

        <motion.div
          className="mt-12 grid grid-cols-1 divide-y divide-border border-y border-border md:mt-14 md:grid-cols-3 md:divide-x md:divide-y-0"
          {...rise(2)}
        >
          {metrics.map((metric) => (
            <div key={metric.label} className="py-6 md:px-8 md:py-8 md:first:pl-0 md:last:pr-0">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl tracking-tight text-ink tabular-nums md:text-3xl">
                  {metric.value}
                </span>
                {metric.suffix ? (
                  <span className="font-mono text-[0.6rem] uppercase tracking-micro text-foreground/60">
                    {metric.suffix}
                  </span>
                ) : null}
              </div>
              <div className="mt-2 max-w-[260px] font-mono text-[0.58rem] uppercase leading-relaxed tracking-micro text-foreground/60">
                {metric.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
