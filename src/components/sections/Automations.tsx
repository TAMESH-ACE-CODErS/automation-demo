import { useState } from 'react'
import { motion } from 'framer-motion'
import { EASE } from '@/lib/motion'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import { formatNumber } from '@/lib/format'
import { cn } from '@/lib/utils'
import { Section } from '../primitives/Section'

const rules = [
  {
    id: 'invoice-link',
    name: 'Invoice + UPI link on order confirmation',
    trigger: 'Order confirmed → invoice generated → payment link sent',
    runs: 214,
    hours: 18,
  },
  {
    id: 'overdue-reminder',
    name: 'Overdue payment reminders',
    trigger: 'Invoice unpaid after 3 days → WhatsApp reminder → 24h follow-up',
    runs: 96,
    hours: 11,
  },
  {
    id: 'stock-reserve',
    name: 'Stock reservation on confirmed orders',
    trigger: 'Order confirmed → units reserved → released on cancel',
    runs: 178,
    hours: 9,
  },
  {
    id: 'exception-route',
    name: 'Exception routing to human review',
    trigger: 'Mismatch, missing tax field or price override → review queue',
    runs: 41,
    hours: 6,
  },
]

interface RuleConfig {
  enabled: boolean
  runs: number
}

const defaultConfig = (): Record<string, RuleConfig> =>
  Object.fromEntries(rules.map((rule) => [rule.id, { enabled: true, runs: rule.runs }]))

export function Automations() {
  const [config, setConfig] = useState<Record<string, RuleConfig>>(defaultConfig)

  const activeRules = rules.filter((rule) => config[rule.id].enabled)
  const runs = useAnimatedNumber(
    activeRules.reduce((sum, rule) => sum + config[rule.id].runs, 0),
  )
  const hours = useAnimatedNumber(
    activeRules.reduce(
      (sum, rule) => sum + rule.hours * (config[rule.id].runs / rule.runs),
      0,
    ),
  )
  const maxRuns = Math.max(...rules.map((rule) => config[rule.id].runs), 1)
  const isDefault = rules.every(
    (rule) => config[rule.id].enabled && config[rule.id].runs === rule.runs,
  )

  function toggle(id: string) {
    setConfig((previous) => ({
      ...previous,
      [id]: { ...previous[id], enabled: !previous[id].enabled },
    }))
  }

  function setRuns(id: string, value: number) {
    setConfig((previous) => ({
      ...previous,
      [id]: { ...previous[id], runs: Math.max(0, Math.round(value)) },
    }))
  }

  return (
    <Section id="automations">
      <div className="max-w-3xl">
        <h2 className="text-3xl tracking-tight text-ink md:text-4xl">
          Automations that keep cash moving.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-foreground/80 md:text-base">
          Four rules run the order-to-payment path. Pause one, or type a new monthly run count,
          and the queue, the bars and the hours change immediately.
        </p>
      </div>

      <div className="mt-9 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="border-t border-border">
            {rules.map((rule) => {
              const ruleConfig = config[rule.id]
              const isOn = ruleConfig.enabled
              return (
                <div key={rule.id} className="border-b border-border py-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-sm text-ink">{rule.name}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-foreground/60">
                        {rule.trigger}
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={isOn}
                      aria-label={`Toggle ${rule.name}`}
                      onClick={() => toggle(rule.id)}
                      className={cn(
                        'relative mt-0.5 flex h-[18px] w-8 shrink-0 items-center rounded-full p-0.5 transition-colors duration-150',
                        isOn ? 'bg-accent' : 'bg-input',
                      )}
                    >
                      <motion.span
                        layout
                        transition={{ duration: 0.15, ease: EASE }}
                        className={cn(
                          'h-3.5 w-3.5 rounded-full bg-white shadow-hairline',
                          isOn && 'ml-auto',
                        )}
                      />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="h-1.5 flex-1 bg-muted">
                      <motion.div
                        className={cn('h-full', isOn ? 'bg-accent' : 'bg-foreground/30')}
                        initial={false}
                        animate={{ width: `${isOn ? (ruleConfig.runs / maxRuns) * 100 : 0}%` }}
                        transition={{ duration: 0.25, ease: EASE }}
                      />
                    </div>
                    <input
                      key={ruleConfig.runs}
                      type="number"
                      min={0}
                      defaultValue={ruleConfig.runs}
                      aria-label={`Runs per month for ${rule.name}`}
                      onBlur={(event) => {
                        const next = Number(event.target.value)
                        if (Number.isFinite(next)) setRuns(rule.id, next)
                      }}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter') event.currentTarget.blur()
                      }}
                      className="w-16 border-b border-input bg-transparent py-0.5 text-right font-mono text-xs text-ink tabular-nums transition-colors duration-150 hover:border-accent focus:border-ring focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    />
                    <span className="w-16 text-right text-xs text-foreground/60">runs / mo</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-border lg:pl-8">
          <span className="text-sm text-foreground/60">Active rules</span>
          <div className="mt-1 flex items-baseline justify-between gap-3">
            <span className="font-mono text-2xl text-ink tabular-nums">
              {activeRules.length} / 4
            </span>
            <span className="text-sm text-foreground/60">running</span>
          </div>

          <div className="mt-6 border-t border-border pt-4">
            <span className="text-sm text-foreground/60">Queue volume</span>
            <div className="mt-1 font-mono text-2xl text-ink tabular-nums">
              {formatNumber(Math.round(runs))}{' '}
              <span className="text-sm text-foreground/50">runs / mo</span>
            </div>
          </div>

          <div className="mt-6 border-t border-border pt-4">
            <span className="text-sm text-foreground/60">Hours reclaimed</span>
            <div className="mt-1 font-mono text-2xl text-ink tabular-nums">
              {hours.toFixed(1)} <span className="text-sm text-foreground/50">hrs / mo</span>
            </div>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-foreground/60">
            Indicative volume from the demo ledger. Toggling a rule or editing its run count
            updates the queue and the hours immediately.
          </p>

          {!isDefault ? (
            <button
              type="button"
              onClick={() => setConfig(defaultConfig())}
              className="mt-3 text-xs text-foreground/60 transition-colors duration-150 hover:text-accent"
            >
              Reset to defaults
            </button>
          ) : null}
        </div>
      </div>
    </Section>
  )
}
