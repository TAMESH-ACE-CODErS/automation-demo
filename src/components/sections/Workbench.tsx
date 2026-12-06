import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatINR } from '@/lib/format'
import { filterCounts, lineItemTotal, matchesFilter, summarize } from '@/lib/ledger'
import { EASE, FAST } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { useLedger } from '@/state/LedgerProvider'
import type { LedgerFilter, LedgerStatus } from '@/types/relay'
import { Micro } from '../primitives/Micro'
import { Section } from '../primitives/Section'

const filters: Array<{ id: LedgerFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'review', label: 'Needs Review' },
  { id: 'overdue', label: 'Overdue' },
  { id: 'settled', label: 'Settled' },
]

const statusMeta: Record<
  LedgerStatus,
  { label: string; variant: 'default' | 'accent' | 'outline' | 'overdue'; dot: string }
> = {
  settled: { label: 'Settled', variant: 'default', dot: 'bg-white' },
  review: { label: 'Needs review', variant: 'accent', dot: 'bg-accent' },
  overdue: { label: 'Overdue', variant: 'overdue', dot: 'bg-accent' },
  awaiting: { label: 'Reminder sent', variant: 'outline', dot: 'bg-foreground/40' },
}

function StatusBadge({ status }: { status: LedgerStatus }) {
  const meta = statusMeta[status]
  return (
    <Badge variant={meta.variant}>
      <span className={cn('h-1 w-1', meta.dot)} aria-hidden="true" />
      {meta.label}
    </Badge>
  )
}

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
    <Section id="workbench" index="03" label="Live Ledger">
      <div className="mb-8 max-w-3xl">
        <h2 className="text-3xl tracking-tight text-ink md:text-4xl">The exception queue.</h2>
        <p className="mt-4 text-sm leading-relaxed text-foreground/80 md:text-base">
          A working slice of the operations ledger. Filter the queue, inspect a record, and resolve
          what is holding up cash or dispatch.
        </p>
      </div>

      <Card className="overflow-hidden rounded-md">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <Micro className="text-ink">RELAY SYSTEMS</Micro>
            <Micro className="text-foreground/40">/ OPERATIONS / WEEK 12</Micro>
          </div>
          <Micro className="flex items-center gap-2 text-accent">
            <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" /> LIVE
          </Micro>
        </div>

        <div className="grid grid-cols-2 gap-px border-b border-border bg-border md:grid-cols-4">
          {summaryCells.map((cell) => (
            <div key={cell.label} className="bg-card px-4 py-3">
              <Micro className="text-foreground/50">{cell.label}</Micro>
              <div className="mt-1.5 font-mono text-sm text-ink tabular-nums">
                {formatINR(cell.value)}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-b border-border px-3 py-2.5">
          {filters.map((item) => {
            const isActive = filter === item.id
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => dispatch({ type: 'SET_FILTER', filter: item.id })}
                className={cn(
                  'relative inline-flex items-center gap-2 rounded-md px-3 py-2 font-mono text-[0.56rem] uppercase tracking-micro transition-colors duration-150',
                  isActive
                    ? 'text-foreground'
                    : 'text-foreground/70 hover:bg-muted hover:text-foreground',
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="ledger-filter"
                    className="absolute inset-0 rounded-md bg-muted after:absolute after:inset-x-2 after:bottom-0 after:h-px after:bg-accent after:content-['']"
                    transition={{ duration: FAST, ease: EASE }}
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
                <span
                  className={cn(
                    'relative z-10 tabular-nums',
                    isActive ? 'text-foreground/60' : 'text-foreground/40',
                  )}
                >
                  {String(counts[item.id]).padStart(2, '0')}
                </span>
              </button>
            )
          })}
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <Micro className="text-foreground/50">ORDERS &amp; INVOICES</Micro>
              <Micro className="text-foreground/40">
                {String(filtered.length).padStart(2, '0')} SHOWN
              </Micro>
            </div>

            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[104px]">Order</TableHead>
                  <TableHead>Account</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((record) => {
                  const isSelected = record.id === selected.id
                  return (
                    <TableRow
                      key={record.id}
                      data-state={isSelected ? 'selected' : undefined}
                      aria-selected={isSelected}
                      tabIndex={0}
                      onClick={() => dispatch({ type: 'SELECT_RECORD', id: record.id })}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault()
                          dispatch({ type: 'SELECT_RECORD', id: record.id })
                        }
                      }}
                      className={cn(
                        'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
                        isSelected && 'shadow-[inset_2px_0_0_#475BA1]',
                      )}
                    >
                      <TableCell className="font-mono text-[0.6rem] tracking-micro text-foreground/50">
                        {record.id}
                      </TableCell>
                      <TableCell className="text-sm text-ink">{record.account}</TableCell>
                      <TableCell className="text-right font-mono text-[0.66rem] text-foreground tabular-nums">
                        {formatINR(record.amount)}
                      </TableCell>
                      <TableCell className="text-right">
                        <StatusBadge status={record.status} />
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>

            {filtered.length === 0 ? (
              <div className="px-4 py-10">
                <Micro className="text-foreground/50">NO RECORDS IN THIS FILTER</Micro>
                <p className="mt-2 text-sm text-foreground/60">
                  The queue is quiet. Switch filters to inspect settled records.
                </p>
              </div>
            ) : null}
          </div>

          <div className="min-w-0 border-t border-border lg:border-l lg:border-t-0">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <Micro className="text-foreground/50">EXCEPTION &amp; ACTION PANEL</Micro>
              <Micro className="text-foreground/40">{selected.id}</Micro>
            </div>

            <div className="p-4 md:p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <Micro className="text-foreground/40">{selected.id}</Micro>
                  <h3 className="mt-2 truncate text-xl tracking-tight text-ink md:text-2xl">
                    {selected.account}
                  </h3>
                </div>
                <div className="text-right">
                  <div className="font-mono text-sm text-ink tabular-nums">
                    {formatINR(selected.amount)}
                  </div>
                  <div className="mt-2">
                    <StatusBadge status={selected.status} />
                  </div>
                </div>
              </div>

              {selected.status !== 'settled' && selected.attentionReason ? (
                <div className="mt-5 border-l-2 border-accent bg-accent/5 px-4 py-3">
                  <Micro className="text-accent">NEEDS ATTENTION</Micro>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                    {selected.attentionReason}
                  </p>
                </div>
              ) : (
                <div className="mt-5 border-l-2 border-border bg-muted/40 px-4 py-3">
                  <Micro className="text-foreground/50">RECONCILED</Micro>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground/70">
                    Settled and matched against the invoice. No action needed.
                  </p>
                </div>
              )}

              <div className="mt-6">
                <Micro className="text-foreground/50">LINE ITEMS</Micro>
                <div className="mt-2 border-t border-border">
                  {selected.lineItems.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-baseline justify-between gap-3 border-b border-border py-2.5 text-xs"
                    >
                      <span className="min-w-0 flex-1 truncate text-foreground">{item.label}</span>
                      <span className="shrink-0 font-mono text-foreground/50 tabular-nums">
                        {item.qty} × {formatINR(item.unitPrice)}
                      </span>
                      <span className="w-20 shrink-0 text-right font-mono text-ink tabular-nums">
                        {formatINR(item.qty * item.unitPrice)}
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between py-2.5">
                    <Micro className="text-foreground/50">TOTAL</Micro>
                    <span className="font-mono text-xs text-ink tabular-nums">
                      {formatINR(total)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border border-border px-3 py-2.5">
                <Micro className="text-foreground/50">PAYMENT STATE</Micro>
                <span className="font-mono text-[0.58rem] text-foreground">
                  {selected.paymentState}
                </span>
              </div>

              {selected.status === 'review' ? (
                <Button
                  className="mt-5 w-full"
                  onClick={() => dispatch({ type: 'APPROVE_AND_SETTLE', id: selected.id })}
                >
                  Approve &amp; Settle
                  <ArrowRight strokeWidth={1.5} aria-hidden="true" />
                </Button>
              ) : null}

              {selected.status === 'overdue' ? (
                <Button
                  className="mt-5 w-full"
                  onClick={() => dispatch({ type: 'SEND_REMINDER', id: selected.id })}
                >
                  Queue Reminder
                  <ArrowRight strokeWidth={1.5} aria-hidden="true" />
                </Button>
              ) : null}

              {selected.status === 'awaiting' ? (
                <Button
                  className="mt-5 w-full"
                  onClick={() => dispatch({ type: 'RECORD_PAYMENT', id: selected.id })}
                >
                  Record Payment <span className="opacity-60">(DEMO)</span>
                </Button>
              ) : null}

              <div className="mt-6 border-t border-border pt-4">
                <div className="flex items-center justify-between">
                  <Micro className="text-foreground/50">ACTIVITY</Micro>
                  <Micro className="text-foreground/40">{selected.activity.length} ENTRIES</Micro>
                </div>
                <div aria-live="polite" className="mt-2 max-h-52 overflow-y-auto">
                  <AnimatePresence initial={false}>
                    {selected.activity.map((entry) => (
                      <motion.div
                        key={entry.id}
                        initial={reduceMotion ? false : { opacity: 0, y: -3 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: FAST, ease: EASE }}
                        className="flex flex-wrap gap-x-2 gap-y-0.5 border-b border-border py-2 font-mono text-[0.56rem] leading-relaxed last:border-b-0"
                      >
                        <span className="text-foreground/40">{entry.at}</span>
                        <span
                          className={
                            entry.channel === 'WHATSAPP' || entry.channel === 'UPI'
                              ? 'text-accent'
                              : 'text-foreground'
                          }
                        >
                          {entry.channel}
                        </span>
                        <span className="min-w-0 flex-1 text-foreground/70">{entry.message}</span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </Section>
  )
}
