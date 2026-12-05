import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { formatINR } from '../../lib/format'
import { useLedger } from '../../state/LedgerProvider'
import { Button } from '../primitives/Button'
import { Micro } from '../primitives/Micro'
import { SectionShell } from '../primitives/SectionShell'
import { StatusPill } from '../primitives/StatusPill'

export function Exceptions() {
  const { orders, dispatch } = useLedger()
  const reduceMotion = useReducedMotion()

  const exceptions = orders.filter(
    (order) => order.status === 'REVIEW' || order.status === 'OVERDUE' || order.status === 'AWAITING',
  )
  const reconciled = orders.filter((order) => order.status === 'PAID').length

  function inspectOrder(id: string) {
    dispatch({ type: 'SELECT_ORDER', id })
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth'
    document.getElementById('artifact')?.scrollIntoView({ behavior, block: 'start' })
  }

  function reason(order: (typeof exceptions)[number]): string {
    if (order.status === 'REVIEW') return 'Invoice held for approval · threshold exceeded'
    if (order.status === 'AWAITING') return 'Payment link sent · awaiting UPI confirmation'
    return `${order.dueLabel ?? 'OVERDUE'} · payment link pending`
  }

  return (
    <SectionShell id="exceptions" index="05" label="Exceptions">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-3xl tracking-tight md:text-5xl">Exceptions, not dashboards</h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted md:text-base">
            The default view is quiet; anything holding up cash flow or dispatch rises to the top
            with a clear reason and a 1-click next action.
          </p>
          <div className="mt-8 inline-flex flex-wrap items-center gap-3 border border-hairline px-3 py-2">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-ink" />
              <Micro className="text-ink">{String(exceptions.length).padStart(2, '0')} OPEN</Micro>
            </span>
            <span className="h-3 w-px bg-hairline" />
            <Micro className="text-muted">{String(reconciled).padStart(2, '0')} RECONCILED</Micro>
          </div>
          <p className="mt-4 max-w-xs font-mono text-[0.56rem] uppercase leading-relaxed tracking-micro text-muted">
            THE QUEUE IS SHARED WITH THE WORKBENCH. RESOLVE ONCE, EVERYWHERE.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="border border-hairline">
            <div className="flex items-center justify-between border-b border-hairline px-4 py-3">
              <Micro className="text-muted">LEDGER / WEEK 12</Micro>
              <Micro className="flex items-center gap-2 text-ink">
                <span className="h-1 w-1 animate-pulse-dot rounded-full bg-ink" /> SYNCED
              </Micro>
            </div>

            <AnimatePresence initial={false}>
              {exceptions.map((order) => (
                <motion.div
                  key={order.id}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.24 }}
                  className="overflow-hidden border-b border-hairline"
                >
                  <div className="p-4 md:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono text-[0.62rem] tracking-micro text-muted">
                        #{order.id} <span className="text-ink">{order.customer}</span>
                      </span>
                      <StatusPill status={order.status} />
                    </div>
                    <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
                      <div className="text-sm text-ink">{reason(order)}</div>
                      <div className="font-mono text-sm text-ink">{formatINR(order.amount)}</div>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <span className="min-w-0 flex-1 truncate font-mono text-[0.55rem] uppercase tracking-micro text-muted">
                        LAST · {order.events[0]?.channel} · {order.events[0]?.message}
                      </span>
                      {order.status === 'REVIEW' ? (
                        <Button variant="outline" onClick={() => inspectOrder(order.id)}>
                          REVIEW INVOICE <span aria-hidden="true">→</span>
                        </Button>
                      ) : null}
                      {order.status === 'OVERDUE' ? (
                        <Button
                          onClick={() => dispatch({ type: 'SEND_PAYMENT_LINK', id: order.id })}
                        >
                          SEND PAYMENT LINK
                        </Button>
                      ) : null}
                      {order.status === 'AWAITING' ? (
                        <Button
                          variant="outline"
                          onClick={() => dispatch({ type: 'MARK_SETTLED', id: order.id })}
                        >
                          MARK SETTLED (DEMO)
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {exceptions.length === 0 ? (
              <div className="flex flex-col items-start gap-3 p-8">
                <Micro className="text-ink">LEDGER CLEAR / NO OPEN EXCEPTIONS</Micro>
                <p className="max-w-sm text-sm leading-relaxed text-muted">
                  Every order is paid, dispatched and reconciled. The queue stays quiet until
                  something actually needs a human.
                </p>
              </div>
            ) : null}

            <div className="flex items-center justify-between px-4 py-3">
              <Micro className="text-muted">SOURCE / RELAY LEDGER</Micro>
              <Micro className="flex items-center gap-2 text-ink">
                SYNCED WITH ARTIFACT <span aria-hidden="true">↑</span>
              </Micro>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}
