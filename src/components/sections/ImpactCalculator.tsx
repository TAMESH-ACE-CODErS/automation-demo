import { useMemo, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { roiDefaults } from '@/data/relayData'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import { formatCompactINR, formatHours, formatINR, formatNumber } from '@/lib/format'
import { ROI_LIMITS, calculateRoi } from '@/lib/roi'
import { Micro } from '../primitives/Micro'
import { Section } from '../primitives/Section'

interface ControlProps {
  id: string
  label: string
  display: string
  value: number
  min: number
  max: number
  step: number
  minLabel: string
  maxLabel: string
  onChange: (value: number) => void
}

function Control({
  id,
  label,
  display,
  value,
  min,
  max,
  step,
  minLabel,
  maxLabel,
  onChange,
}: ControlProps) {
  const labelId = `${id}-label`

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <span
          id={labelId}
          className="font-mono text-[0.6rem] uppercase tracking-micro text-foreground/60"
        >
          {label}
        </span>
        <output className="font-mono text-sm text-ink tabular-nums">{display}</output>
      </div>
      <Slider
        id={id}
        aria-labelledby={labelId}
        className="mt-4"
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={([next]) => onChange(next)}
      />
      <div className="mt-2 flex justify-between font-mono text-[0.5rem] uppercase tracking-micro text-foreground/40">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  )
}

export function ImpactCalculator() {
  const [inputs, setInputs] = useState(roiDefaults)
  const result = useMemo(() => calculateRoi(inputs), [inputs])

  const cash = useAnimatedNumber(result.cashSurfaced)
  const lift = useAnimatedNumber(result.conversionLift)
  const hours = useAnimatedNumber(result.hoursReclaimed)

  function update<K extends keyof typeof inputs>(key: K, value: (typeof inputs)[K]) {
    setInputs((previous) => ({ ...previous, [key]: value }))
  }

  return (
    <Section id="roi" index="04" label="Impact">
      <div className="max-w-3xl">
        <h2 className="text-3xl tracking-tight text-ink md:text-4xl">
          Profit and conversion leakage.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-foreground/80 md:text-base">
          Model your own operation. The same exceptions that delay invoices also delay dispatch,
          follow-up and conversion.
        </p>
      </div>

      <div className="mt-9 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <Micro className="text-foreground/50">INPUTS / 03</Micro>
            <Micro className="text-foreground/40">DRAG TO MODEL</Micro>
          </div>
          <div className="space-y-8 pt-6">
            <Control
              id="roi-orders"
              label="Monthly orders"
              display={formatNumber(inputs.monthlyOrders)}
              value={inputs.monthlyOrders}
              min={ROI_LIMITS.monthlyOrders.min}
              max={ROI_LIMITS.monthlyOrders.max}
              step={ROI_LIMITS.monthlyOrders.step}
              minLabel={formatNumber(ROI_LIMITS.monthlyOrders.min)}
              maxLabel={formatNumber(ROI_LIMITS.monthlyOrders.max)}
              onChange={(value) => update('monthlyOrders', value)}
            />
            <Control
              id="roi-aov"
              label="Average order value (₹)"
              display={formatINR(inputs.avgOrderValue)}
              value={inputs.avgOrderValue}
              min={ROI_LIMITS.avgOrderValue.min}
              max={ROI_LIMITS.avgOrderValue.max}
              step={ROI_LIMITS.avgOrderValue.step}
              minLabel={formatCompactINR(ROI_LIMITS.avgOrderValue.min)}
              maxLabel={formatCompactINR(ROI_LIMITS.avgOrderValue.max)}
              onChange={(value) => update('avgOrderValue', value)}
            />
            <Control
              id="roi-leak"
              label="Leak / delay rate"
              display={`${inputs.leakRate}%`}
              value={inputs.leakRate}
              min={ROI_LIMITS.leakRate.min}
              max={ROI_LIMITS.leakRate.max}
              step={ROI_LIMITS.leakRate.step}
              minLabel={`${ROI_LIMITS.leakRate.min}%`}
              maxLabel={`${ROI_LIMITS.leakRate.max}%`}
              onChange={(value) => update('leakRate', value)}
            />
          </div>

          <div className="mt-8 border-t border-border pt-4">
            <Micro className="text-foreground/50">CURRENT LEAK EXPOSURE</Micro>
            <div className="mt-2 font-mono text-sm text-ink tabular-nums">
              {formatINR(result.leakedValue)} / mo
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Card className="overflow-hidden rounded-md">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <Micro className="text-foreground/50">PROJECTED RECOVERY / MONTH</Micro>
              <Micro className="text-primary">INDICATIVE</Micro>
            </div>

            <div className="p-5 md:p-6">
              <Micro className="text-foreground/50">ESTIMATED MONTHLY CASH SURFACED</Micro>
              <div className="mt-2 text-4xl tracking-tight text-ink tabular-nums sm:text-5xl">
                {formatINR(cash)}
              </div>
              <div className="mt-2 font-mono text-[0.52rem] uppercase tracking-micro text-foreground/50">
                VS {formatINR(result.leakedValue)} LEAKED / MO · 65% RECOVERY MODEL
              </div>

              <div className="mt-7 grid divide-y divide-border border-y border-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="py-4 sm:pr-4">
                  <Micro className="text-foreground/50">PROJECTED CONVERSION LIFT</Micro>
                  <div className="mt-3 text-2xl tracking-tight text-ink tabular-nums">
                    +{Math.round(lift)}%
                  </div>
                  <div className="mt-1 font-mono text-[0.5rem] uppercase tracking-micro text-foreground/40">
                    RANGE +18%–32%
                  </div>
                </div>
                <div className="py-4 sm:pl-4">
                  <Micro className="text-foreground/50">HOURS RECLAIMED / MO</Micro>
                  <div className="mt-3 text-2xl tracking-tight text-ink tabular-nums">
                    {formatHours(hours)} <span className="text-sm text-foreground/50">hrs / mo</span>
                  </div>
                  <div className="mt-1 font-mono text-[0.5rem] uppercase tracking-micro text-foreground/40">
                    RECONCILIATION + FOLLOW-UP
                  </div>
                </div>
              </div>

              <p className="mt-5 font-mono text-[0.54rem] uppercase leading-relaxed tracking-micro text-foreground/40">
                MODEL: 65% of leaked value recovered through same-day follow-up and reconciled
                ledgers · 5 min manual reconciliation per order + 15 min per leaked invoice ·
                conversion lift mapped across the 5–25% leakage range. Indicative, not a guarantee.
              </p>
            </div>
          </Card>

          <figure className="mt-6">
            <div className="border border-border bg-muted/30 p-2">
              <img
                src="/images/profit-curve.png"
                width={1200}
                height={760}
                alt="Profit curve chart pairing monthly order volume bars with the cash surfaced curve"
                decoding="async"
                className="block h-auto w-full border border-border bg-background"
              />
              <figcaption className="flex items-center justify-between gap-3 px-1 pt-2">
                <Micro className="text-foreground/50">RECOVERY CURVE / 65% MODEL</Micro>
                <Micro className="flex items-center gap-1.5 text-accent">
                  <span className="h-1 w-1 bg-accent" aria-hidden="true" /> CASH SURFACED
                </Micro>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </Section>
  )
}
