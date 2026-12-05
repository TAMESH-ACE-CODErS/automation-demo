import { LinkButton } from '../primitives/Button'
import { Micro } from '../primitives/Micro'

const metrics = [
  { value: '₹1.45L', suffix: '/ mo', label: 'Avg. delayed or leaked receivables surfaced' },
  { value: '2.4x', suffix: '', label: 'Faster quote-to-payment turnaround' },
  { value: '99.4%', suffix: '', label: 'Order, stock & invoice match rate' },
]

export function Hero() {
  return (
    <section id="top" className="relative">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="pt-14 md:pt-24">
          <Micro className="text-graphite/60">SYSTEMS &amp; WORKFLOW ENGINEERING</Micro>
          <h1 className="mt-6 max-w-5xl text-[clamp(2.75rem,7vw,6rem)] font-medium leading-[0.98] tracking-[-0.045em] text-ink">
            One ledger from order to payment.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-graphite/80 md:text-lg">
            Orders, stock movements, and invoices stay aligned in one place—flagging only
            exceptions that need a decision.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <LinkButton href="#ledger">Open live ledger →</LinkButton>
            <LinkButton href="#roi" variant="outline">
              Calculate ROI
            </LinkButton>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 divide-y divide-rule border-y border-rule md:mt-20 md:grid-cols-3 md:divide-x md:divide-y-0">
          {metrics.map((metric) => (
            <div key={metric.label} className="py-7 md:px-8 md:py-9 md:first:pl-0 md:last:pr-0">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl tracking-tight text-ink tabular-nums md:text-3xl">
                  {metric.value}
                </span>
                {metric.suffix ? (
                  <span className="font-mono text-[0.6rem] uppercase tracking-micro text-graphite/60">
                    {metric.suffix}
                  </span>
                ) : null}
              </div>
              <div className="mt-2 max-w-[260px] font-mono text-[0.58rem] uppercase leading-relaxed tracking-micro text-graphite/60">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
