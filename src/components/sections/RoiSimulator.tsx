import { useMemo, useState, type CSSProperties } from 'react'
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber'
import { formatCompactINR, formatHours, formatINR, formatNumber } from '../../lib/format'
import { ROI_DEFAULTS, ROI_LIMITS, calculateRoi } from '../../lib/roi'
import type { RoiInputs } from '../../types/ledger'
import { Micro } from '../primitives/Micro'
import { SectionShell } from '../primitives/SectionShell'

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
        <label htmlFor={id} className="font-mono text-[0.62rem] uppercase tracking-micro text-muted">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-sm text-ink">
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
      <div className="mt-1 flex justify-between font-mono text-[0.52rem] uppercase tracking-micro text-muted">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  )
}

export function RoiSimulator() {
  const [inputs, setInputs] = useState<RoiInputs>(ROI_DEFAULTS)
  const result = useMemo(() => calculateRoi(inputs), [inputs])

  const recovered = useAnimatedNumber(result.recoveredProfit)
  const hours = useAnimatedNumber(result.adminHours)
  const lift = useAnimatedNumber(result.conversionLift)

  function update<K extends keyof RoiInputs>(key: K, value: RoiInputs[K]) {
    setInputs((previous) => ({ ...previous, [key]: value }))
  }

  return (
    <SectionShell id="roi" index="06" label="ROI Simulator">
      <div className="max-w-3xl">
        <h2 className="text-3xl tracking-tight md:text-5xl">Profit &amp; conversion leak simulator</h2>
        <p className="mt-5 text-sm leading-relaxed text-muted md:text-base">
          Model your own operation. The same exceptions that delay invoices also delay dispatch,
          follow-up and conversion.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <Micro className="text-muted">INPUTS / 03</Micro>
            <Micro className="text-muted">DRAG TO MODEL</Micro>
          </div>
          <div className="space-y-8 border-t border-hairline pt-6">
            <SliderControl
              id="roi-orders"
              label="Monthly orders / inquiries"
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
              id="roi-ticket"
              label="Average order / ticket value"
              display={formatINR(inputs.avgTicket)}
              value={inputs.avgTicket}
              min={ROI_LIMITS.avgTicket.min}
              max={ROI_LIMITS.avgTicket.max}
              step={ROI_LIMITS.avgTicket.step}
              minLabel={formatCompactINR(ROI_LIMITS.avgTicket.min)}
              maxLabel={formatCompactINR(ROI_LIMITS.avgTicket.max)}
              onChange={(value) => update('avgTicket', value)}
            />
            <SliderControl
              id="roi-leakage"
              label="Manual leakage / delayed payment rate"
              display={`${inputs.leakageRate}%`}
              value={inputs.leakageRate}
              min={ROI_LIMITS.leakageRate.min}
              max={ROI_LIMITS.leakageRate.max}
              step={ROI_LIMITS.leakageRate.step}
              minLabel={`${ROI_LIMITS.leakageRate.min}%`}
              maxLabel={`${ROI_LIMITS.leakageRate.max}%`}
              onChange={(value) => update('leakageRate', value)}
            />
          </div>
          <div className="mt-8 border border-hairline p-4">
            <Micro className="text-muted">CURRENT LEAK EXPOSURE</Micro>
            <div className="mt-2 font-mono text-sm text-ink">{formatINR(result.leakedValue)} / mo</div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="border border-hairline">
            <div className="flex items-center justify-between border-b border-hairline px-4 py-3">
              <Micro className="text-muted">PROJECTED RECOVERY / MONTH</Micro>
              <Micro className="text-ink">INDICATIVE</Micro>
            </div>
            <div className="p-5 md:p-8">
              <Micro className="text-muted">MONTHLY PROFIT RECOVERED</Micro>
              <div className="mt-2 text-4xl tracking-tight tabular-nums sm:text-5xl xl:text-6xl">
                {formatINR(recovered)}
              </div>
              <div className="mt-2 font-mono text-[0.55rem] uppercase tracking-micro text-muted">
                VS {formatINR(result.leakedValue)} LEAKED / MO · 65% RECOVERY MODEL
              </div>

              <div className="mt-8 grid gap-px border border-hairline bg-hairline sm:grid-cols-2">
                <div className="bg-obsidian p-4">
                  <Micro className="text-muted">ADMIN HOURS SAVED / MONTH</Micro>
                  <div className="mt-3 text-2xl tracking-tight tabular-nums">
                    {formatHours(hours)} <span className="text-sm text-muted">hrs</span>
                  </div>
                </div>
                <div className="bg-obsidian p-4">
                  <Micro className="text-muted">CONVERSION LIFT / INSTANT FOLLOW-UP</Micro>
                  <div className="mt-3 text-2xl tracking-tight tabular-nums">
                    +{Math.round(lift)}%
                  </div>
                  <div className="mt-1 font-mono text-[0.52rem] uppercase tracking-micro text-muted">
                    RANGE +18%–32%
                  </div>
                </div>
              </div>

              <p className="mt-6 font-mono text-[0.56rem] uppercase leading-relaxed tracking-micro text-muted">
                MODEL: 65% of leaked value recovered via same-day follow-up and reconciled ledgers ·
                5 min manual reconciliation per order + 15 min per leaked invoice · conversion lift
                mapped across the 5–25% leakage range. Indicative, not a guarantee.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}
