import { useMemo, useState, type CSSProperties } from 'react'
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber'
import { formatCompactINR, formatHours, formatINR, formatNumber } from '../../lib/format'
import { ROI_LIMITS, calculateRoi } from '../../lib/roi'
import { roiDefaults } from '../../data/relayData'
import { Micro } from '../primitives/Micro'
import { Section } from '../primitives/Section'

interface SliderControlProps {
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

function SliderControl({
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
}: SliderControlProps) {
  const fill = ((value - min) / (max - min)) * 100

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-mono text-[0.6rem] uppercase tracking-micro text-graphite/60">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-sm text-ink tabular-nums">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="range mt-3"
        style={{ '--fill': `${fill}%` } as CSSProperties}
      />
      <div className="mt-1 flex justify-between font-mono text-[0.5rem] uppercase tracking-micro text-graphite/40">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  )
}

export function ImpactCalculator() {
  const [inputs, setInputs] = useState(roiDefaults)
  const result = useMemo(() => calculateRoi(inputs), [inputs])

  const cash = useAnimatedNumber(result.cashUnlocked)
  const lift = useAnimatedNumber(result.conversionLift)
  const hours = useAnimatedNumber(result.hoursReclaimed)

  function update<K extends keyof typeof inputs>(key: K, value: (typeof inputs)[K]) {
    setInputs((previous) => ({ ...previous, [key]: value }))
  }

  return (
    <Section id="roi" index="05" label="Impact Calculator">
      <div className="max-w-3xl">
        <h2 className="text-3xl tracking-tight text-ink md:text-4xl">Profit and conversion leakage.</h2>
        <p className="mt-4 text-sm leading-relaxed text-graphite/80 md:text-base">
          Model your own operation. The same exceptions that delay invoices also delay dispatch,
          follow-up and conversion.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center justify-between border-b border-rule pb-3">
            <Micro className="text-graphite/50">INPUTS / 03</Micro>
            <Micro className="text-graphite/40">DRAG TO MODEL</Micro>
          </div>
          <div className="space-y-8 pt-6">
            <SliderControl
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
            <SliderControl
              id="roi-aov"
              label="Average order value"
              display={formatINR(inputs.avgOrderValue)}
              value={inputs.avgOrderValue}
              min={ROI_LIMITS.avgOrderValue.min}
              max={ROI_LIMITS.avgOrderValue.max}
              step={ROI_LIMITS.avgOrderValue.step}
              minLabel={formatCompactINR(ROI_LIMITS.avgOrderValue.min)}
              maxLabel={formatCompactINR(ROI_LIMITS.avgOrderValue.max)}
              onChange={(value) => update('avgOrderValue', value)}
            />
            <SliderControl
              id="roi-leak"
              label="Current leak / delay rate"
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

          <div className="mt-8 border border-rule p-4">
            <Micro className="text-graphite/50">CURRENT LEAK EXPOSURE</Micro>
            <div className="mt-2 font-mono text-sm text-ink tabular-nums">
              {formatINR(result.leakedValue)} / mo
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="border border-rule">
            <div className="flex items-center justify-between border-b border-rule px-4 py-3">
              <Micro className="text-graphite/50">PROJECTED RECOVERY / MONTH</Micro>
              <Micro className="text-accent">INDICATIVE</Micro>
            </div>

            <div className="p-5 md:p-7">
              <Micro className="text-graphite/50">ESTIMATED MONTHLY CASH UNLOCKED</Micro>
              <div className="mt-2 text-4xl tracking-tight text-ink tabular-nums sm:text-5xl">
                {formatINR(cash)}
              </div>
              <div className="mt-2 font-mono text-[0.52rem] uppercase tracking-micro text-graphite/50">
                VS {formatINR(result.leakedValue)} LEAKED / MO · 65% RECOVERY MODEL
              </div>

              <div className="mt-8 grid gap-px border border-rule bg-rule sm:grid-cols-2">
                <div className="bg-paper p-4">
                  <Micro className="text-graphite/50">PROJECTED CONVERSION LIFT</Micro>
                  <div className="mt-3 text-2xl tracking-tight text-ink tabular-nums">
                    +{Math.round(lift)}%
                  </div>
                  <div className="mt-1 font-mono text-[0.5rem] uppercase tracking-micro text-graphite/40">
                    RANGE +18%–32%
                  </div>
                </div>
                <div className="bg-paper p-4">
                  <Micro className="text-graphite/50">MANUAL HOURS RECLAIMED / MONTH</Micro>
                  <div className="mt-3 text-2xl tracking-tight text-ink tabular-nums">
                    {formatHours(hours)} <span className="text-sm text-graphite/50">hrs</span>
                  </div>
                  <div className="mt-1 font-mono text-[0.5rem] uppercase tracking-micro text-graphite/40">
                    RECONCILIATION + FOLLOW-UP
                  </div>
                </div>
              </div>

              <p className="mt-6 font-mono text-[0.54rem] uppercase leading-relaxed tracking-micro text-graphite/40">
                MODEL: 65% of leaked value recovered through same-day follow-up and reconciled
                ledgers · 5 min manual reconciliation per order + 15 min per leaked invoice ·
                conversion lift mapped across the 5–25% leakage range. Indicative, not a guarantee.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
