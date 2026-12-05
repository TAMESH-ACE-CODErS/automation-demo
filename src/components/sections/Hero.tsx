import { TargetMark } from '../primitives/TargetMark'
import { Micro } from '../primitives/Micro'

const metrics = [
  {
    value: '₹1.4L+',
    suffix: '/ mo',
    label: 'Avg. leaked dues & delayed invoice recovery',
  },
  {
    value: '< 90 sec',
    suffix: '',
    label: 'Order-to-invoice & WhatsApp payment sync',
  },
  {
    value: '99.4%',
    suffix: '',
    label: 'Single-source-of-truth ledger accuracy',
  },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <div className="flex items-center justify-between gap-4 border-b border-hairline py-4">
          <Micro className="text-muted">OPERATIONS / PAYMENT RECONCILIATION</Micro>
          <Micro className="hidden text-muted md:block">CONCEPT 2026</Micro>
          <Micro className="text-muted">INDIA</Micro>
        </div>

        <div className="pt-12 md:pt-20">
          <h1 className="text-[clamp(5.5rem,19vw,17rem)] font-medium leading-[0.76] tracking-[-0.07em]">
            Relay
          </h1>

          <div className="grid gap-10 pb-14 pt-10 md:grid-cols-12 md:pb-20 md:pt-14">
            <p className="max-w-2xl text-lg leading-relaxed text-muted md:col-span-7 md:text-2xl">
              An operations &amp; payment reconciliation layer built around{' '}
              <span className="text-ink">actual cash flow</span>—not another bloated dashboard.
            </p>
            <div className="md:col-span-5 md:flex md:justify-end">
              <div className="w-full max-w-xs border border-hairline p-5">
                <div className="flex items-center justify-between">
                  <Micro className="text-muted">SYSTEM</Micro>
                  <Micro className="flex items-center gap-2 text-ink">
                    <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-ink" />
                    LIVE
                  </Micro>
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <TargetMark className="h-14 w-14 shrink-0 text-ink" />
                  <div className="font-mono text-[0.58rem] uppercase leading-relaxed tracking-micro text-muted">
                    ONE LEDGER
                    <br />
                    <span className="text-ink">ZERO RECONCILIATION GAPS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-hairline">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 px-5 md:grid-cols-3 md:px-8">
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className={
                'border-hairline py-8 md:px-8 md:py-10 ' +
                (index > 0 ? 'border-t md:border-l md:border-t-0' : 'md:pl-0')
              }
            >
              <div className="flex items-baseline gap-2">
                <span className="text-2xl tracking-tight md:text-3xl">{metric.value}</span>
                {metric.suffix ? (
                  <span className="font-mono text-[0.62rem] uppercase tracking-micro text-muted">
                    {metric.suffix}
                  </span>
                ) : null}
              </div>
              <div className="mt-2 max-w-[240px] font-mono text-[0.6rem] uppercase leading-relaxed tracking-micro text-muted">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
