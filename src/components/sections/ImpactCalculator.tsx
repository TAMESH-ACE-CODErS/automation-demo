import { useMemo, useState } from 'react'
import { Slider } from '@/components/ui/slider'
import { roiDefaults } from '@/data/relayData'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import { formatCompactINR, formatHours, formatINR, formatNumber } from '@/lib/format'
import { ROI_LIMITS, calculateRoi } from '@/lib/roi'
import { Section } from '../primitives/Section'
import { LeakChart } from './LeakChart'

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
        <span id={labelId} className="text-sm text-foreground/70">
          {label}
        </span>
        <div className="flex items-baseline gap-1">
          {display.startsWith('₹') ? (
            <span className="text-sm text-foreground/60">₹</span>
          ) : null}
          <input
            key={value}
            type="number"
            defaultValue={value}
            min={min}
            max={max}
            step={step}
            aria-label={display}
            onBlur={(event) => {
              const next = Number(event.target.value)
              if (Number.isFinite(next)) {
                onChange(Math.min(max, Math.max(min, Math.round(next))))
              }
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') event.currentTarget.blur()
            }}
            className="w-20 border-b border-input bg-transparent py-0.5 text-right font-mono text-sm text-foreground tabular-nums transition-colors duration-150 hover:border-primary focus:border-ring focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          {display.endsWith('%') ? (
            <span className="text-sm text-foreground/60">%</span>
          ) : null}
        </div>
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
      <div className="mt-2 flex justify-between text-xs text-foreground/60">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  )
}

const lossSources = [
  { label: 'Delayed or overdue payments', share: 0.45 },
  { label: 'Unbilled work and late invoices', share: 0.3 },
  { label: 'Order-to-stock mismatches', share: 0.25 },
]

export function ImpactCalculator() {
  const [inputs, setInputs] = useState(roiDefaults)
  const result = useMemo(() => calculateRoi(inputs), [inputs])

  const cash = useAnimatedNumber(result.cashSurfaced)
  const lift = useAnimatedNumber(result.conversionLift)
  const hours = useAnimatedNumber(result.hoursReclaimed)

  const perPointLeak = inputs.monthlyOrders * inputs.avgOrderValue * 0.01
  const perOrderLeak = inputs.avgOrderValue * (inputs.leakRate / 100)

  function update<K extends keyof typeof inputs>(key: K, value: (typeof inputs)[K]) {
    setInputs((previous) => ({ ...previous, [key]: value }))
  }

  return (
    <Section id="roi">
      <div className="max-w-3xl">
        <h2 className="text-3xl tracking-tight text-foreground md:text-4xl">
          Profit and conversion leakage.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-foreground/80 md:text-base">
          Model your own operation. Drag a control and every figure, bar and exposure row
          recalculates. The same exceptions that delay invoices also delay dispatch, follow-up and
          conversion.
        </p>
      </div>

      <div className="mt-9 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="space-y-8 border-t border-border pt-6">
            <Control
              id="roi-orders"
              label="Monthly inquiries / orders"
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
              label="Average ticket value (₹)"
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
            <span className="text-sm text-foreground/70">Current leak exposure</span>
            <div className="mt-2 font-mono text-2xl text-foreground tabular-nums">
              {formatINR(result.leakedValue)}{' '}
              <span className="text-sm text-foreground/60">/ mo</span>
            </div>
            <p className="mt-2 text-sm text-foreground/70">
              At {inputs.monthlyOrders} orders × {formatINR(inputs.avgOrderValue)} with a{' '}
              {inputs.leakRate}% leak rate.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <LeakChart leakedValue={result.leakedValue} cashSurfaced={result.cashSurfaced} />

          <div className="mt-6 grid grid-cols-1 divide-y divide-border border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="py-4 sm:pr-4">
              <span className="text-xs text-foreground/70">Cash surfaced</span>
              <div className="mt-2 font-mono text-lg text-foreground tabular-nums">{formatINR(cash)}</div>
            </div>
            <div className="py-4 sm:px-4">
              <span className="text-xs text-foreground/70">Conversion lift</span>
              <div className="mt-2 font-mono text-lg text-foreground tabular-nums">
                +{Math.round(lift)}%
              </div>
            </div>
            <div className="py-4 sm:pl-4">
              <span className="text-xs text-foreground/70">Hours reclaimed</span>
              <div className="mt-2 font-mono text-lg text-foreground tabular-nums">{formatHours(hours)}</div>
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-foreground/70">
            Model: 65% of leaked value recovered through same-day follow-up and reconciled ledgers
            · 5 min manual reconciliation per order + 15 min per leaked invoice. Indicative, not a
            guarantee.
          </p>
        </div>
      </div>

      <div className="mt-12 border-t border-border pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <h3 className="text-lg tracking-tight text-foreground">Where the leak sits.</h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/70">
              The monthly exposure split across the three places it usually hides. Drag the sliders
              above and watch which line grows.
            </p>
          </div>
          <p className="font-mono text-sm text-foreground/70 tabular-nums">
            total {formatINR(result.leakedValue)} / mo
          </p>
        </div>

        <div className="mt-6 border-y border-border">
          {lossSources.map((source) => (
            <div
              key={source.label}
              className="grid gap-2 border-b border-border py-4 last:border-b-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_130px] md:items-center md:gap-6"
            >
              <span className="text-sm text-foreground">{source.label}</span>
              <div className="h-1.5 w-full bg-muted">
                <div className="h-full bg-primary" style={{ width: `${source.share * 100}%` }} />
              </div>
              <span className="font-mono text-sm text-foreground tabular-nums md:text-right">
                {formatINR(result.leakedValue * source.share)}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-3 text-sm text-foreground/70 md:grid-cols-2">
          <p>
            Each 1% of leak rate adds{' '}
            <span className="font-mono text-foreground tabular-nums">{formatINR(perPointLeak)}</span> / mo
            of exposure at your current volume.
          </p>
          <p>
            Each order carries{' '}
            <span className="font-mono text-foreground tabular-nums">{formatINR(perOrderLeak)}</span> of
            average leak. Same-day follow-up is what closes it.
          </p>
        </div>
      </div>
    </Section>
  )
}
