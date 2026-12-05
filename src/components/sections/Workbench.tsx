import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { formatINR } from '../../lib/format'
import { filterCounts, lineItemTotal, matchesFilter, summarize } from '../../lib/ledger'
import { useLedger } from '../../state/LedgerProvider'
import type { LedgerFilter } from '../../types/relay'
import { Button } from '../primitives/Button'
import { Micro } from '../primitives/Micro'
import { Section } from '../primitives/Section'
import { StatusPill } from '../primitives/StatusPill'

const filters: Array<{ id: LedgerFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'review', label: 'Needs Review' },
  { id: 'overdue', label: 'Overdue' },
  { id: 'settled', label: 'Settled' },
]

export function Workbench() {
  const { records, selectedId, filter, dispatch } = useLedger()
  const reduceMotion = useReducedMotion()

  const filtered = records.filter((record) => matchesFilter(record, filter))
  const selected = records.find((record) => record.id === selectedId) ?? filtered[0] ?? records[0]
  const summary = summarize(records)
  const counts = filterCounts(records)
  const total = lineItemTotal(selected)

  const summaryCells = [
    { label: 'Open value', value: summary.openValue },
    { label: 'Needs review', value: summary.reviewValue },
    { label: 'Overdue', value: summary.overdueValue },
    { label: 'Settled', value: summary.settledValue },
  ]

  return (
    <Section id="ledger" index="04" label="Live Workbench">
      <div className="mb-8 max-w-3xl">
        <h2 className="text-3xl tracking-tight text-ink md:text-4xl">The exception queue.</h2>
        <p className="mt-4 text-sm leading-relaxed text-graphite/80 md:text-base">
          A working slice of the operations ledger. Filter the queue, inspect a record, and resolve
          what is holding up cash or dispatch.
        </p>
      </div>

      <div className="border border-rule">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <Micro className="text-ink">RELAY SYSTEMS</Micro>
            <Micro className="text-graphite/40">/ OPERATIONS / WEEK 12</Micro>
          </div>
          <Micro className="flex items-center gap-2 text-accent">
            <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" /> LIVE
          </Micro>
        </div>

        <div className="grid grid-cols-2 gap-px border-b border-rule bg-rule md:grid-cols-4">
          {summaryCells.map((cell) => (
            <div key={cell.label} className="bg-paper px-4 py-3">
              <Micro className="text-graphite/50">{cell.label}</Micro>
              <div className="mt-1.5 font-mono text-sm text-ink tabular-nums">
                {formatINR(cell.value)}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-b border-rule px-4 py-3">
          {filters.map((item) => {
            const isActive = filter === item.id
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => dispatch({ type: 'SET_FILTER', filter: item.id })}
                className={
                  'inline-flex items-center gap-2 border px-3 py-2 font-mono text-[0.56rem] uppercase tracking-micro transition-colors ' +
                  (isActive
                    ? 'border-accent bg-accent text-white'
                    : 'border-rule text-graphite/70 hover:border-graphite/40')
                }
              >
                {item.label}
                <span className={isActive ? 'text-white/70' : 'text-graphite/40'}>
                  {String(counts[item.id]).padStart(2, '0')}
                </span>
              </button>
            )
          })}
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <div className="flex items-center justify-between border-b border-rule px-4 py-2.5">
              <Micro className="text-graphite/50">ORDERS &amp; INVOICES</Micro>
              <Micro className="text-graphite/40">
                {String(filtered.length).padStart(2, '0')} SHOWN
              </Micro>
            </div>

            <div className="hidden border-b border-rule px-4 py-2.5 font-mono text-[0.52rem] uppercase tracking-micro text-graphite/40 md:grid md:grid-cols-[104px_minmax(0,1fr)_110px_96px]">
              <span>Order</span>
              <span>Account</span>
              <span className="text-right">Amount</span>
              <span className="text-right">Status</span>
            </div>

            {filtered.map((record) => {
              const isSelected = record.id === selected.id
              return (
                <button
                  key={record.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => dispatch({ type: 'SELECT_RECORD', id: record.id })}
                  className={
                    'grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1.5 border-b border-rule px-4 py-3.5 text-left transition-colors md:grid-cols-[104px_minmax(0,1fr)_110px_96px] md:gap-y-0 ' +
                    (isSelected
                      ? 'bg-accent/5 shadow-[inset_2px_0_0_#475BA1]'
                      : 'hover:bg-rule/40')
                  }
                >
                  <span className="order-1 font-mono text-[0.6rem] tracking-micro text-graphite/50">
                    {record.id}
                  </span>
                  <span className="order-2 justify-self-end md:order-4">
                    <StatusPill status={record.status} />
                  </span>
                  <span className="order-3 min-w-0 truncate text-sm text-ink md:order-2">
                    {record.account}
                  </span>
                  <span className="order-4 justify-self-end font-mono text-[0.66rem] text-graphite tabular-nums md:order-3 md:text-right">
                    {formatINR(record.amount)}
                  </span>
                </button>
              )
            })}

            {filtered.length === 0 ? (
              <div className="px-4 py-10">
                <Micro className="text-graphite/50">NO RECORDS IN THIS FILTER</Micro>
                <p className="mt-2 text-sm text-graphite/60">
                  The queue is quiet. Switch filters to inspect settled records.
                </p>
              </div>
            ) : null}
          </div>

          <div className="min-w-0 border-t border-rule lg:border-l lg:border-t-0">
            <div className="flex items-center justify-between border-b border-rule px-4 py-2.5">
              <Micro className="text-graphite/50">EXCEPTION &amp; ACTION PANEL</Micro>
              <Micro className="text-graphite/40">{selected.id}</Micro>
            </div>

            <div className="p-4 md:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <Micro className="text-graphite/40">{selected.id}</Micro>
                  <h3 className="mt-2 truncate text-xl tracking-tight text-ink md:text-2xl">
                    {selected.account}
                  </h3>
                </div>
                <div className="text-right">
                  <div className="font-mono text-sm text-ink tabular-nums">
                    {formatINR(selected.amount)}
                  </div>
                  <div className="mt-2">
                    <StatusPill status={selected.status} />
                  </div>
                </div>
              </div>

              {selected.status !== 'settled' && selected.attentionReason ? (
                <div className="mt-5 border-l-2 border-accent bg-accent/5 px-4 py-3">
                  <Micro className="text-accent">NEEDS ATTENTION</Micro>
                  <p className="mt-1.5 text-sm leading-relaxed text-graphite">
                    {selected.attentionReason}
                  </p>
                </div>
              ) : (
                <div className="mt-5 border-l-2 border-rule bg-rule/40 px-4 py-3">
                  <Micro className="text-graphite/50">RECONCILED</Micro>
                  <p className="mt-1.5 text-sm leading-relaxed text-graphite/70">
                    Settled and matched against the invoice. No action needed.
                  </p>
                </div>
              )}

              <div className="mt-6">
                <Micro className="text-graphite/50">LINE ITEMS</Micro>
                <div className="mt-2 border-t border-rule">
                  {selected.lineItems.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-baseline justify-between gap-3 border-b border-rule py-2.5 text-xs"
                    >
                      <span className="min-w-0 flex-1 truncate text-graphite">{item.label}</span>
                      <span className="shrink-0 font-mono text-graphite/50 tabular-nums">
                        {item.qty} × {formatINR(item.unitPrice)}
                      </span>
                      <span className="w-20 shrink-0 text-right font-mono text-ink tabular-nums">
                        {formatINR(item.qty * item.unitPrice)}
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between py-2.5">
                    <Micro className="text-graphite/50">TOTAL</Micro>
                    <span className="font-mono text-xs text-ink tabular-nums">
                      {formatINR(total)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border border-rule px-3 py-2.5">
                <Micro className="text-graphite/50">PAYMENT STATE</Micro>
                <span className="font-mono text-[0.58rem] text-graphite">{selected.paymentState}</span>
              </div>

              {selected.status === 'review' ? (
                <Button
                  className="mt-5 w-full"
                  onClick={() => dispatch({ type: 'APPROVE_AND_SETTLE', id: selected.id })}
                >
                  APPROVE &amp; SETTLE <span aria-hidden="true">→</span>
                </Button>
              ) : null}

              {selected.status === 'overdue' ? (
                <Button
                  className="mt-5 w-full"
                  onClick={() => dispatch({ type: 'SEND_REMINDER', id: selected.id })}
                >
                  SEND REMINDER <span aria-hidden="true">→</span>
                </Button>
              ) : null}

              {selected.status === 'awaiting' ? (
                <Button
                  className="mt-5 w-full"
                  onClick={() => dispatch({ type: 'RECORD_PAYMENT', id: selected.id })}
                >
                  RECORD PAYMENT <span className="opacity-60">(DEMO)</span>
                </Button>
              ) : null}

              <div className="mt-6 border-t border-rule pt-4">
                <div className="flex items-center justify-between">
                  <Micro className="text-graphite/50">ACTIVITY</Micro>
                  <Micro className="text-graphite/40">{selected.activity.length} ENTRIES</Micro>
                </div>
                <div aria-live="polite" className="mt-2 max-h-52 overflow-y-auto">
                  <AnimatePresence initial={false}>
                    {selected.activity.map((entry) => (
                      <motion.div
                        key={entry.id}
                        initial={reduceMotion ? false : { opacity: 0, y: -3 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-wrap gap-x-2 gap-y-0.5 border-b border-rule py-2 font-mono text-[0.56rem] leading-relaxed last:border-b-0"
                      >
                        <span className="text-graphite/40">{entry.at}</span>
                        <span
                          className={
                            entry.channel === 'WHATSAPP' || entry.channel === 'UPI'
                              ? 'text-accent'
                              : 'text-graphite'
                          }
                        >
                          {entry.channel}
                        </span>
                        <span className="min-w-0 flex-1 text-graphite/70">{entry.message}</span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
