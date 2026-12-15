import { useEffect, useState } from 'react'
import { AnimatePresence, motion, Reorder, useDragControls } from 'framer-motion'
import { ChevronDown, GripVertical } from 'lucide-react'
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

interface UndoState {
  config: Record<string, RuleConfig>
  label: string
}

const defaultConfig = (): Record<string, RuleConfig> =>
  Object.fromEntries(rules.map((rule) => [rule.id, { enabled: true, runs: rule.runs }]))

const defaultOrder = () => rules.map((rule) => rule.id)

interface RuleRowProps {
  rule: (typeof rules)[number]
  config: RuleConfig
  expanded: boolean
  share: number
  maxRuns: number
  onToggle: () => void
  onRuns: (value: number) => void
  onExpand: () => void
}

function RuleRow({
  rule,
  config,
  expanded,
  share,
  maxRuns,
  onToggle,
  onRuns,
  onExpand,
}: RuleRowProps) {
  const controls = useDragControls()
  const isOn = config.enabled
  const hoursSaved = rule.hours * (config.runs / rule.runs)

  return (
    <Reorder.Item
      value={rule.id}
      dragListener={false}
      dragControls={controls}
      className="border-b border-border py-4 transition-colors hover:bg-muted/30"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 gap-2.5">
          <button
            type="button"
            aria-label={`Reorder ${rule.name}`}
            onPointerDown={(event) => controls.start(event)}
            className="mt-0.5 cursor-grab touch-none text-foreground/30 transition-colors duration-150 hover:text-foreground/60 active:cursor-grabbing"
          >
            <GripVertical className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <div className="min-w-0">
            <button
              type="button"
              onClick={onExpand}
              aria-expanded={expanded}
              className="flex items-center gap-1.5 text-left text-sm text-foreground"
            >
              {rule.name}
              <motion.span
                animate={{ rotate: expanded ? 180 : 0 }}
                transition={{ duration: 0.15, ease: EASE }}
              >
                <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.5} />
              </motion.span>
            </button>
            <p className="mt-1 text-xs leading-relaxed text-foreground/60">{rule.trigger}</p>
          </div>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={isOn}
          aria-label={`Toggle ${rule.name}`}
          onClick={onToggle}
          className={cn(
            'relative mt-0.5 flex h-[18px] w-8 shrink-0 items-center rounded-full p-0.5 transition-colors duration-150',
            isOn ? 'bg-primary' : 'bg-input',
          )}
        >
          <motion.span
            layout
            transition={{ duration: 0.15, ease: EASE }}
            className={cn('h-3.5 w-3.5 rounded-full bg-white shadow-hairline', isOn && 'ml-auto')}
          />
        </button>
      </div>

      <div className="mt-3 flex items-center gap-3 pl-6">
        <div className="h-1.5 flex-1 bg-muted">
          <motion.div
            className={cn('h-full', isOn ? 'bg-primary' : 'bg-foreground/30')}
            initial={false}
            animate={{ width: `${isOn ? (config.runs / Math.max(maxRuns, 1)) * 100 : 0}%` }}
            transition={{ duration: 0.25, ease: EASE }}
          />
        </div>
        <input
          key={config.runs}
          type="number"
          min={0}
          defaultValue={config.runs}
          aria-label={`Runs per month for ${rule.name}`}
          onBlur={(event) => {
            const next = Number(event.target.value)
            if (Number.isFinite(next)) onRuns(next)
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter') event.currentTarget.blur()
          }}
          className="w-16 border-b border-input bg-transparent py-0.5 text-right font-mono text-xs text-foreground tabular-nums transition-colors duration-150 hover:border-primary focus:border-ring focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        <span className="w-16 text-right text-xs text-foreground/60">runs / mo</span>
      </div>

      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            key="detail"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="ml-6 mt-3 grid grid-cols-3 gap-3 border-t border-border pt-3">
              <div>
                <span className="text-xs text-foreground/50">Hours / mo</span>
                <div className="mt-1 font-mono text-sm text-foreground tabular-nums">
                  {hoursSaved.toFixed(1)}
                </div>
              </div>
              <div>
                <span className="text-xs text-foreground/50">Runs / mo</span>
                <div className="mt-1 font-mono text-sm text-foreground tabular-nums">
                  {config.runs}
                </div>
              </div>
              <div>
                <span className="text-xs text-foreground/50">Share of queue</span>
                <div className="mt-1 font-mono text-sm text-foreground tabular-nums">
                  {share.toFixed(0)}%
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </Reorder.Item>
  )
}

export function Automations() {
  const [config, setConfig] = useState<Record<string, RuleConfig>>(defaultConfig)
  const [order, setOrder] = useState<string[]>(defaultOrder)
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const [undo, setUndo] = useState<UndoState | null>(null)

  const orderedRules = order
    .map((id) => rules.find((rule) => rule.id === id))
    .filter((rule): rule is (typeof rules)[number] => Boolean(rule))

  const activeRules = rules.filter((rule) => config[rule.id].enabled)
  const totalRuns = activeRules.reduce((sum, rule) => sum + config[rule.id].runs, 0)
  const runs = useAnimatedNumber(totalRuns)
  const hours = useAnimatedNumber(
    activeRules.reduce(
      (sum, rule) => sum + rule.hours * (config[rule.id].runs / rule.runs),
      0,
    ),
  )
  const isDefault = rules.every(
    (rule) => config[rule.id].enabled && config[rule.id].runs === rule.runs,
  )

  function snapshot(label: string) {
    setUndo({ config, label })
  }

  function toggle(id: string) {
    snapshot('Rule toggled')
    setConfig((previous) => ({
      ...previous,
      [id]: { ...previous[id], enabled: !previous[id].enabled },
    }))
  }

  function setRuns(id: string, value: number) {
    snapshot('Run count changed')
    setConfig((previous) => ({
      ...previous,
      [id]: { ...previous[id], runs: Math.max(0, Math.round(value)) },
    }))
  }

  function handleUndo() {
    if (!undo) return
    setConfig(undo.config)
    setUndo(null)
  }

  function reset() {
    snapshot('Reset to defaults')
    setConfig(defaultConfig())
    setOrder(defaultOrder())
  }

  useEffect(() => {
    if (!undo) return
    const timer = setTimeout(() => setUndo(null), 6000)
    return () => clearTimeout(timer)
  }, [undo])

  return (
    <Section id="automations">
      <div className="max-w-3xl">
        <h2 className="text-3xl tracking-tight text-foreground md:text-4xl">
          Automations that keep cash moving.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-foreground/80 md:text-base">
          Four rules run the order-to-payment path. Pause one, type a new monthly run count, expand
          it for detail, or drag it to reprioritise.
        </p>
      </div>

      <div className="mt-9 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reorder.Group
            axis="y"
            values={order}
            onReorder={setOrder}
            className="border-t border-border"
          >
            {orderedRules.map((rule) => (
              <RuleRow
                key={rule.id}
                rule={rule}
                config={config[rule.id]}
                expanded={Boolean(expanded[rule.id])}
                share={totalRuns > 0 ? (config[rule.id].runs / totalRuns) * 100 : 0}
                maxRuns={Math.max(...rules.map((r) => config[r.id].runs), 1)}
                onToggle={() => toggle(rule.id)}
                onRuns={(value) => setRuns(rule.id, value)}
                onExpand={() =>
                  setExpanded((previous) => ({
                    ...previous,
                    [rule.id]: !previous[rule.id],
                  }))
                }
              />
            ))}
          </Reorder.Group>
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-border lg:pl-8">
          <span className="text-sm text-foreground/60">Active rules</span>
          <div className="mt-1 flex items-baseline justify-between gap-3">
            <span className="font-mono text-2xl text-foreground tabular-nums">
              {activeRules.length} / 4
            </span>
            <span className="text-sm text-foreground/60">running</span>
          </div>

          <div className="mt-6 border-t border-border pt-4">
            <span className="text-sm text-foreground/60">Queue volume</span>
            <div className="mt-1 font-mono text-2xl text-foreground tabular-nums">
              {formatNumber(Math.round(runs))}{' '}
              <span className="text-sm text-foreground/50">runs / mo</span>
            </div>
          </div>

          <div className="mt-6 border-t border-border pt-4">
            <span className="text-sm text-foreground/60">Hours reclaimed</span>
            <div className="mt-1 font-mono text-2xl text-foreground tabular-nums">
              {hours.toFixed(1)} <span className="text-sm text-foreground/50">hrs / mo</span>
            </div>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-foreground/60">
            Indicative volume from the demo ledger. Every change can be undone for six seconds.
          </p>

          {!isDefault ? (
            <button
              type="button"
              onClick={reset}
              className="mt-3 text-xs text-foreground/60 transition-colors duration-150 hover:text-primary"
            >
              Reset to defaults
            </button>
          ) : null}
        </div>
      </div>

      <AnimatePresence>
        {undo ? (
          <motion.div
            key="undo"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="fixed bottom-5 left-0 right-0 z-50 mx-auto flex w-fit items-center gap-3 overflow-hidden rounded-md border border-primary-border bg-primary px-3 py-2 text-sm text-primary-foreground shadow-float"
          >
            <span>{undo.label}</span>
            <button
              type="button"
              onClick={handleUndo}
              className="underline underline-offset-2 hover:no-underline"
            >
              Undo
            </button>
            <motion.span
              className="absolute bottom-0 left-0 h-px bg-primary"
              initial={{ width: '100%' }}
              animate={{ width: 0 }}
              transition={{ duration: 6, ease: 'linear' }}
              aria-hidden="true"
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </Section>
  )
}
