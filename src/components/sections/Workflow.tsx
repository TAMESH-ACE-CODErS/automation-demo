import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import { workflowStages } from '@/data/relayData'
import { EASE, FAST } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Section } from '../primitives/Section'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const stageMeta: Record<
  string,
  { runtime: string; action: string; metric: string; metricLabel: string; load: number }
> = {
  order: {
    runtime: '21ms',
    action: 'Capture the inquiry and open the order',
    metric: '14',
    metricLabel: 'inquiries waiting',
    load: 62,
  },
  stock: {
    runtime: '24ms',
    action: 'Reserve units against the order',
    metric: '38',
    metricLabel: 'units held',
    load: 38,
  },
  invoice: {
    runtime: '42ms',
    action: 'Generate the invoice and UPI link',
    metric: '6',
    metricLabel: 'invoices queued',
    load: 46,
  },
  settlement: {
    runtime: '18ms',
    action: 'Match the payment and send the receipt',
    metric: '₹74,000',
    metricLabel: 'awaiting settlement',
    load: 88,
  },
}

interface LogEntry {
  id: number
  time: string
  message: string
}

function Readout({ label, body, accent }: { label: string; body: string; accent?: boolean }) {
  return (
    <div className="grid gap-1 px-4 py-4 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-4">
      <span className={accent ? 'text-sm text-accent' : 'text-sm text-foreground/60'}>{label}</span>
      <p className="max-w-2xl text-sm leading-relaxed text-foreground">{body}</p>
    </div>
  )
}

export function Workflow() {
  const [active, setActive] = useState(workflowStages[0].id)
  const [completed, setCompleted] = useState<Record<string, boolean>>({})
  const [log, setLog] = useState<LogEntry[]>([])
  const reduceMotion = useReducedMotion()

  const activeStage = workflowStages.find((stage) => stage.id === active) ?? workflowStages[0]
  const meta = stageMeta[activeStage.id]
  const isDone = Boolean(completed[activeStage.id])
  const doneCount = Object.values(completed).filter(Boolean).length

  function runStep() {
    if (isDone) return
    setCompleted((previous) => ({ ...previous, [activeStage.id]: true }))
    setLog((previous) =>
      [
        {
          id: Date.now(),
          time: new Date().toLocaleTimeString('en-GB', {
            hour: '2-digit',
            minute: '2-digit',
          }),
          message: `${activeStage.name} · ${meta.action}`,
        },
        ...previous,
      ].slice(0, 3),
    )
  }

  function reset() {
    setCompleted({})
    setLog([])
  }

  return (
    <Section id="workflow">
      <div className="max-w-3xl">
        <h2 className="text-3xl tracking-tight text-ink md:text-4xl">
          One order, four accountable steps.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-foreground/70 md:text-base">
          Each stage has an automatic path and a named moment where a person decides. Pick a stage,
          inspect it, and run the automated step.
        </p>
      </div>

      <Tabs value={active} onValueChange={setActive} className="mt-9">
        <TabsList className="w-full justify-start overflow-x-auto md:justify-between">
          {workflowStages.map((stage) => (
            <TabsTrigger
              key={stage.id}
              value={stage.id}
              className="flex-1 justify-start md:justify-center"
            >
              {stage.name}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {workflowStages.map((stage) => (
              <TabsContent key={stage.id} value={stage.id}>
                <motion.div
                  key={stage.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: FAST, ease: EASE }}
                  className="border border-border"
                >
                  <div className="border-b border-border px-4 py-3">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-sm text-foreground/60">Stage load</span>
                      <span className="font-mono text-xs text-ink tabular-nums">
                        {stageMeta[stage.id].load}%
                      </span>
                    </div>
                    <div className="mt-2 h-1 w-full overflow-hidden bg-muted">
                      <motion.div
                        className="h-full bg-accent"
                        initial={reduceMotion ? false : { width: 0 }}
                        animate={{ width: `${stageMeta[stage.id].load}%` }}
                        transition={{ duration: 0.45, ease: EASE }}
                      />
                    </div>
                  </div>
                  <div className="divide-y divide-border">
                    <Readout label="Automated" body={stage.automates} />
                    <Readout label="Needs review" body={stage.humanReview} accent />
                    <Readout label="Impact" body={stage.impact} />
                  </div>
                </motion.div>
              </TabsContent>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="border border-border">
              <div className="border-b border-border px-4 py-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-foreground/70">Automation runner</span>
                  <span className="font-mono text-xs text-foreground/50 tabular-nums">
                    {doneCount} / 4 done
                  </span>
                </div>
                <div className="mt-2 h-1 w-full overflow-hidden bg-muted">
                  <motion.div
                    className="h-full bg-accent"
                    initial={false}
                    animate={{ width: `${(doneCount / 4) * 100}%` }}
                    transition={{ duration: 0.3, ease: EASE }}
                  />
                </div>
              </div>

              <ol className="px-4 py-4">
                {workflowStages.map((stage, index) => {
                  const stageDone = Boolean(completed[stage.id])
                  const stageActive = stage.id === activeStage.id
                  return (
                    <li key={stage.id} className="relative flex gap-3 pb-5 last:pb-0">
                      {index < workflowStages.length - 1 ? (
                        <span
                          className="absolute left-[9px] top-5 h-full w-px bg-border"
                          aria-hidden="true"
                        />
                      ) : null}
                      <span
                        className={cn(
                          'relative z-10 mt-0.5 flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full border font-mono text-[10px] tabular-nums transition-colors duration-150',
                          stageDone
                            ? 'border-accent bg-accent text-accent-foreground'
                            : stageActive
                              ? 'border-accent bg-background text-accent'
                              : 'border-input bg-background text-foreground/40',
                        )}
                        aria-hidden="true"
                      >
                        {stageDone ? <Check className="h-3 w-3" strokeWidth={2} /> : index + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActive(stage.id)}
                        className="min-w-0 flex-1 text-left"
                      >
                        <span
                          className={cn(
                            'block text-sm transition-colors duration-150',
                            stageActive ? 'text-ink' : 'text-foreground/70 hover:text-foreground',
                          )}
                        >
                          {stage.name}
                        </span>
                        <span className="block text-xs text-foreground/50">{stage.sublabel}</span>
                      </button>
                      <span className="font-mono text-xs text-foreground/40 tabular-nums">
                        {stageMeta[stage.id].runtime}
                      </span>
                    </li>
                  )
                })}
              </ol>

              <div className="border-t border-border px-4 py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm text-foreground/70">Next automated step</span>
                  <span className="font-mono text-xs text-foreground/50 tabular-nums">
                    {meta.metric} {meta.metricLabel}
                  </span>
                </div>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={activeStage.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: FAST, ease: EASE }}
                    className="mt-1 text-sm text-ink"
                  >
                    {meta.action}
                  </motion.p>
                </AnimatePresence>
                <Button type="button" className="mt-3 w-full" onClick={runStep} disabled={isDone}>
                  {isDone ? 'Step completed' : 'Run step'}
                </Button>

                <div aria-live="polite" className="mt-3 min-h-[1.5rem]">
                  <AnimatePresence initial={false}>
                    {log.map((entry) => (
                      <motion.div
                        key={entry.id}
                        initial={reduceMotion ? false : { opacity: 0, y: -3 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: FAST, ease: EASE }}
                        className="flex gap-2 font-mono text-xs leading-relaxed text-foreground/60"
                      >
                        <span className="text-foreground/40">{entry.time}</span>
                        <span className="min-w-0 flex-1 truncate">{entry.message}</span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {doneCount > 0 ? (
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-2 text-xs text-foreground/50 transition-colors duration-150 hover:text-accent"
                  >
                    Reset runner
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </Tabs>
    </Section>
  )
}
