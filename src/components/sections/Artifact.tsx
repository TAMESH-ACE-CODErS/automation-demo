import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { AlertTriangle, Check, Clock3, type LucideIcon } from 'lucide-react'
import { formatINR } from '../../lib/format'
import { useLedger } from '../../state/LedgerProvider'
import type { StageState } from '../../types/ledger'
import { Button } from '../primitives/Button'
import { Icon } from '../primitives/Icon'
import { Micro } from '../primitives/Micro'
import { SectionShell } from '../primitives/SectionShell'
import { StatusPill } from '../primitives/StatusPill'

const stageIcons: Record<StageState, LucideIcon> = {
  DONE: Check,
  ACTIVE: AlertTriangle,
  PENDING: Clock3,
  BLOCKED: AlertTriangle,
}

export function Artifact() {
  const { orders, selectedId, dispatch } = useLedger()
  const reduceMotion = useReducedMotion()

  const workbenchOrders = orders.filter((order) => order.inWorkbench)
  const selected = orders.find((order) => order.id === selectedId) ?? workbenchOrders[0]

  return (
    <SectionShell id="artifact" index="04" label="Artifact">
      <div className="mb-8 max-w-3xl">
        <h2 className="text-3xl tracking-tight md:text-5xl">The live workbench</h2>
        <p className="mt-5 text-sm leading-relaxed text-muted md:text-base">
          A working slice of the operations console. Select an order, inspect its verification
          chain, and resolve the exception holding cash flow.
        </p>
      </div>

      <div className="border border-hairline bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <Micro className="text-ink">RELAY SYSTEMS</Micro>
            <Micro className="text-muted">/ OPERATIONS / WEEK 12</Micro>
          </div>
          <Micro className="flex items-center gap-2 text-ink">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-ink" /> LIVE
          </Micro>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="border-hairline lg:border-r">
            <div className="flex items-center justify-between border-b border-hairline px-4 py-3">
              <Micro className="text-muted">OPEN ORDERS &amp; PAYMENTS</Micro>
              <Micro className="text-muted">{String(workbenchOrders.length).padStart(2, '0')}</Micro>
            </div>
            <div>
              {workbenchOrders.map((order) => {
                const isSelected = order.id === selected.id
                return (
                  <button
                    key={order.id}
                    type="button"
                    onClick={() => dispatch({ type: 'SELECT_ORDER', id: order.id })}
                    aria-pressed={isSelected}
                    className={
                      'block w-full border-b border-hairline px-4 py-4 text-left transition-colors last:border-b-0 ' +
                      (isSelected ? 'bg-obsidian' : 'hover:bg-obsidian/60')
                    }
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2 font-mono text-[0.62rem] tracking-micro text-muted">
                        <span
                          className={isSelected ? 'h-1 w-1 bg-ink' : 'h-1 w-1 bg-hairline'}
                          aria-hidden="true"
                        />
                        #{order.id}
                      </span>
                      <StatusPill status={order.status} />
                    </div>
                    <div className="mt-2 flex items-baseline justify-between gap-3">
                      <span className="truncate text-sm text-ink">{order.customer}</span>
                      <span className="shrink-0 font-mono text-[0.68rem] text-muted">
                        {formatINR(order.amount)}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
            <div className="flex items-center justify-between border-t border-hairline px-4 py-3">
              <Micro className="text-muted">SELECTED</Micro>
              <Micro className="text-ink">#{selected.id}</Micro>
            </div>
          </div>

          <div className="flex min-w-0 flex-col">
            <div className="border-b border-hairline p-4 md:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <Micro className="text-muted">ORDER {selected.id}</Micro>
                  <h3 className="mt-2 truncate text-2xl tracking-tight">{selected.customer}</h3>
                </div>
                <div className="text-right">
                  <div className="font-mono text-sm text-ink">{formatINR(selected.amount)}</div>
                  <div className="mt-2">
                    <StatusPill status={selected.status} />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 md:p-6">
              <Micro className="text-muted">VERIFICATION CHAIN</Micro>
              <div className="mt-3 border-t border-hairline">
                {selected.stages.map((stage) => {
                  const StageIcon = stageIcons[stage.state]
                  return (
                    <div key={stage.key} className="flex items-start gap-3 border-b border-hairline py-3">
                      <span className="mt-0.5 shrink-0 text-ink">
                        <Icon icon={StageIcon} size={13} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <Micro className="text-muted">{stage.key}</Micro>
                        <div className="mt-1 text-xs leading-relaxed text-ink">{stage.detail}</div>
                      </div>
                      <Micro
                        className={
                          stage.state === 'DONE' || stage.state === 'ACTIVE'
                            ? 'shrink-0 text-ink'
                            : 'shrink-0 text-muted'
                        }
                      >
                        {stage.state}
                      </Micro>
                    </div>
                  )
                })}
              </div>

              {selected.status === 'REVIEW' ? (
                <div className="mt-5">
                  <Button
                    className="w-full"
                    onClick={() => dispatch({ type: 'APPROVE_INVOICE', id: selected.id })}
                  >
                    REVIEW &amp; APPROVE INVOICE <span aria-hidden="true">→</span>
                  </Button>
                  <p className="mt-2 text-center font-mono text-[0.55rem] uppercase tracking-micro text-muted">
                    APPROVAL RELEASES WHATSAPP RECEIPT + DISPATCH
                  </p>
                </div>
              ) : (
                <div className="mt-5 flex items-center justify-between border border-hairline px-4 py-3">
                  <Micro className="text-muted">ACTION REQUIRED</Micro>
                  <Micro className="text-ink">NONE / RECONCILED</Micro>
                </div>
              )}
            </div>

            <div className="mt-auto border-t border-hairline">
              <div className="flex items-center justify-between px-4 py-2">
                <Micro className="text-muted">EVENT LOG</Micro>
                <Micro className="text-muted">{selected.events.length} ENTRIES</Micro>
              </div>
              <div
                aria-live="polite"
                className="max-h-48 overflow-y-auto px-4 pb-4 font-mono text-[0.6rem] leading-relaxed"
              >
                <AnimatePresence initial={false}>
                  {selected.events.map((event) => (
                    <motion.div
                      key={event.id}
                      initial={reduceMotion ? false : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-wrap gap-x-2 gap-y-1 border-t border-hairline py-2"
                    >
                      <span className="text-muted">{event.at}</span>
                      <span className="text-ink">{event.channel}</span>
                      <span className="min-w-0 flex-1 text-muted">{event.message}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}
