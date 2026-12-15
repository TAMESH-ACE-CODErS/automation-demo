import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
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
import type { LedgerRecordDraft } from '@/state/ledgerReducer'
import type { LedgerFilter, LedgerStatus } from '@/types/relay'
import { Section } from '../primitives/Section'
import { LeakMap } from './LeakMap'

const filters: Array<{ id: LedgerFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'review', label: 'Needs Review' },
  { id: 'overdue', label: 'Overdue' },
  { id: 'settled', label: 'Settled' },
]

const statusMeta: Record<LedgerStatus, { label: string; dot: string; text: string }> = {
  settled: { label: 'Settled', dot: 'bg-success', text: 'text-success' },
  review: { label: 'Needs review', dot: 'bg-warning', text: 'text-warning' },
  overdue: { label: 'Overdue', dot: 'bg-destructive', text: 'text-destructive' },
  awaiting: { label: 'Reminder sent', dot: 'bg-warning', text: 'text-warning' },
}

const statusOptions: Array<{ value: LedgerStatus; label: string }> = [
  { value: 'review', label: 'Needs review' },
  { value: 'overdue', label: 'Overdue' },
  { value: 'awaiting', label: 'Awaiting payment' },
  { value: 'settled', label: 'Settled' },
]

const paymentDefaults: Record<LedgerStatus, string> = {
  review: 'UPI link staged · not sent',
  overdue: 'Bank transfer · not received',
  awaiting: 'UPI link sent · awaiting payment',
  settled: 'UPI · settled',
}

const emptyDraft: LedgerRecordDraft = {
  account: '',
  amount: 50000,
  status: 'review',
  paymentState: paymentDefaults.review,
  attentionReason: '',
}

const fieldClass =
  'w-full rounded-sm border border-input bg-background px-2.5 py-2 text-sm text-foreground transition-colors duration-150 placeholder:text-foreground/30 hover:border-primary focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30'

type EditorState = { mode: 'create' } | { mode: 'edit'; id: string } | null

function StatusBadge({ status }: { status: LedgerStatus }) {
  const meta = statusMeta[status]
  return (
    <span className={cn('inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium', meta.text)}>
      <span className={cn('h-1.5 w-1.5 rounded-full', meta.dot)} aria-hidden="true" />
      {meta.label}
    </span>
  )
}

export function Workbench() {
  const { records, selectedId, filter, dispatch } = useLedger()
  const reduceMotion = useReducedMotion()
  const [editor, setEditor] = useState<EditorState>(null)
  const [draft, setDraft] = useState<LedgerRecordDraft>(emptyDraft)

  const filtered = records.filter((record) => matchesFilter(record, filter))
  const selected = records.find((record) => record.id === selectedId) ?? filtered[0] ?? records[0]
  const summary = summarize(records)
  const counts = filterCounts(records)
  const total = selected ? lineItemTotal(selected) : 0
  const canSave = draft.account.trim().length > 0 && draft.amount > 0

  const summaryCells = [
    { label: 'Open value', value: summary.openValue },
    { label: 'Needs review', value: summary.reviewValue },
    { label: 'Overdue', value: summary.overdueValue },
    { label: 'Settled', value: summary.settledValue },
  ]

  function openCreate() {
    setDraft(emptyDraft)
    setEditor({ mode: 'create' })
  }

  function openEdit() {
    if (!selected) return
    setDraft({
      account: selected.account,
      amount: selected.amount,
      status: selected.status,
      paymentState: selected.paymentState,
      attentionReason: selected.attentionReason ?? '',
    })
    setEditor({ mode: 'edit', id: selected.id })
  }

  function updateDraft<K extends keyof LedgerRecordDraft>(
    key: K,
    value: LedgerRecordDraft[K],
  ) {
    setDraft((previous) => ({ ...previous, [key]: value }))
  }

  function save() {
    if (!canSave || !editor) return
    if (editor.mode === 'create') dispatch({ type: 'CREATE_RECORD', draft })
    else dispatch({ type: 'UPDATE_RECORD', id: editor.id, draft })
    setEditor(null)
  }

  function remove() {
    if (!editor || editor.mode !== 'edit' || records.length <= 1) return
    dispatch({ type: 'DELETE_RECORD', id: editor.id })
    setEditor(null)
  }

  return (
    <Section id="workbench">
      <div className="mb-8 max-w-3xl">
        <h2 className="text-3xl tracking-tight text-foreground md:text-4xl">The exception queue.</h2>
        <p className="mt-4 text-sm leading-relaxed text-foreground/70 md:text-base">
          A working slice of the operations ledger. Filter the queue, inspect a record, and resolve
          what is holding up cash or dispatch. Create, edit and delete records as the data changes.
        </p>
      </div>

      <div className="border-y border-border">
        <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2 border-b border-border px-4 py-3">
          {summaryCells.map((cell) => (
            <div key={cell.label} className="flex items-baseline gap-2">
              <span className="text-xs text-foreground/70">{cell.label}</span>
              <span className="font-mono text-sm text-foreground tabular-nums">
                {formatINR(cell.value)}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-b border-border px-3 py-2">
          <div className="flex flex-wrap items-center gap-0.5 rounded-lg bg-muted p-1">
            {filters.map((item) => {
              const isActive = filter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => dispatch({ type: 'SET_FILTER', filter: item.id })}
                  className={cn(
                    'relative inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-[0.8rem] transition-colors duration-150',
                    isActive ? 'text-foreground' : 'text-foreground/70 hover:text-foreground',
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="ledger-filter"
                      className="absolute inset-0 rounded-md bg-background shadow-hairline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                  <span
                    className={cn(
                      'relative z-10 text-xs tabular-nums',
                      isActive ? 'text-foreground/70' : 'text-foreground/40',
                    )}
                  >
                    {String(counts[item.id]).padStart(2, '0')}
                  </span>
                </button>
              )
            })}
          </div>
          <Button variant="outline" size="sm" className="ml-auto" onClick={openCreate}>
            New record
          </Button>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
          <div className="min-w-0">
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
                  const isSelected = record.id === selected?.id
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
                        isSelected && 'shadow-[inset_2px_0_0_rgb(var(--foreground))]',
                      )}
                    >
                      <TableCell className="font-mono text-xs text-foreground/60">
                        {record.id}
                      </TableCell>
                      <TableCell className="text-sm text-foreground">{record.account}</TableCell>
                      <TableCell className="text-right font-mono text-sm text-foreground tabular-nums">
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
                <p className="text-sm text-foreground/70">
                  No records in this filter. Switch filters or create a new record.
                </p>
              </div>
            ) : null}
          </div>

          <div className="min-w-0 border-t border-border lg:border-l lg:border-t-0">
            {editor ? (
              <div className="p-4 md:p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg tracking-tight text-foreground">
                    {editor.mode === 'create' ? 'New record' : 'Edit record'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditor(null)}
                    className="text-sm text-foreground/60 transition-colors duration-150 hover:text-foreground"
                  >
                    Cancel
                  </button>
                </div>

                <div className="mt-4 space-y-3">
                  <div>
                    <label htmlFor="record-account" className="text-xs text-foreground/70">
                      Account
                    </label>
                    <input
                      id="record-account"
                      value={draft.account}
                      onChange={(event) => updateDraft('account', event.target.value)}
                      placeholder="Client or business name"
                      className={fieldClass + ' mt-1.5'}
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="record-amount" className="text-xs text-foreground/70">
                        Amount (₹)
                      </label>
                      <input
                        id="record-amount"
                        type="number"
                        min={1}
                        value={draft.amount}
                        onChange={(event) => updateDraft('amount', Number(event.target.value))}
                        className={fieldClass + ' mt-1.5'}
                      />
                    </div>
                    <div>
                      <label htmlFor="record-status" className="text-xs text-foreground/70">
                        Status
                      </label>
                      <select
                        id="record-status"
                        value={draft.status}
                        onChange={(event) => {
                          const status = event.target.value as LedgerStatus
                          setDraft((previous) => ({
                            ...previous,
                            status,
                            paymentState: paymentDefaults[status],
                          }))
                        }}
                        className={fieldClass + ' mt-1.5'}
                      >
                        {statusOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="record-payment" className="text-xs text-foreground/70">
                      Payment state
                    </label>
                    <input
                      id="record-payment"
                      value={draft.paymentState}
                      onChange={(event) => updateDraft('paymentState', event.target.value)}
                      className={fieldClass + ' mt-1.5'}
                    />
                  </div>

                  <div>
                    <label htmlFor="record-reason" className="text-xs text-foreground/70">
                      Attention reason
                    </label>
                    <textarea
                      id="record-reason"
                      rows={2}
                      value={draft.attentionReason}
                      onChange={(event) => updateDraft('attentionReason', event.target.value)}
                      placeholder="What is holding this record up?"
                      className={fieldClass + ' mt-1.5 resize-none'}
                    />
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <Button type="button" onClick={save} disabled={!canSave} className="flex-1">
                    {editor.mode === 'create' ? 'Create record' : 'Save changes'}
                  </Button>
                  {editor.mode === 'edit' ? (
                    <Button
                      type="button"
                      variant="destructive"
                      onClick={remove}
                      disabled={records.length <= 1}
                    >
                      Delete
                    </Button>
                  ) : null}
                </div>
              </div>
            ) : selected ? (
              <div className="p-4 md:p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <span className="font-mono text-xs text-foreground/40">{selected.id}</span>
                    <h3 className="mt-2 truncate text-xl tracking-tight text-foreground md:text-2xl">
                      {selected.account}
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-sm text-foreground tabular-nums">
                      {formatINR(selected.amount)}
                    </div>
                    <div className="mt-2">
                      <StatusBadge status={selected.status} />
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="-mr-2 mt-1 h-7 px-2 text-xs"
                      onClick={openEdit}
                    >
                      Edit
                    </Button>
                  </div>
                </div>

                {selected.status !== 'settled' && selected.attentionReason ? (
                  <div className="mt-5 border-l-2 border-primary bg-primary/5 px-4 py-3">
                    <p className="text-sm leading-relaxed text-foreground">
                      {selected.attentionReason}
                    </p>
                  </div>
                ) : (
                  <div className="mt-5 border-l-2 border-border bg-muted/40 px-4 py-3">
                    <p className="text-sm leading-relaxed text-foreground/70">
                      Settled and matched against the invoice. No action needed.
                    </p>
                  </div>
                )}

                <div className="mt-6">
                  <h4 className="text-sm font-medium text-foreground">Line items</h4>
                  <div className="mt-2 border-t border-border">
                    {selected.lineItems.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-baseline justify-between gap-3 border-b border-border py-2.5 text-xs"
                      >
                        <span className="min-w-0 flex-1 truncate text-foreground">{item.label}</span>
                        <span className="shrink-0 font-mono text-foreground/60 tabular-nums">
                          {item.qty} × {formatINR(item.unitPrice)}
                        </span>
                        <span className="w-20 shrink-0 text-right font-mono text-foreground tabular-nums">
                          {formatINR(item.qty * item.unitPrice)}
                        </span>
                      </div>
                    ))}
                    <div className="flex items-center justify-between py-2.5">
                      <span className="text-xs text-foreground/60">Total</span>
                      <span className="font-mono text-xs text-foreground tabular-nums">
                        {formatINR(total)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border border-border px-3 py-2.5">
                  <span className="text-xs text-foreground/60">Payment state</span>
                  <span className="font-mono text-xs text-foreground">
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
                    Send Reminder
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
                  <h4 className="text-sm font-medium text-foreground">Activity</h4>
                  <div aria-live="polite" className="mt-2 max-h-52 overflow-y-auto">
                    <AnimatePresence initial={false}>
                      {selected.activity.map((entry) => (
                        <motion.div
                          key={entry.id}
                          initial={reduceMotion ? false : { opacity: 0, y: -3 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: FAST, ease: EASE }}
                          className="flex flex-wrap gap-x-2 gap-y-0.5 border-b border-border py-2 font-mono text-xs leading-relaxed last:border-b-0"
                        >
                          <span className="text-foreground/40">{entry.at}</span>
                          <span
                            className={
                              entry.channel === 'WHATSAPP' || entry.channel === 'UPI'
                                ? 'text-primary'
                                : 'text-foreground'
                            }
                          >
                            {entry.channel}
                          </span>
                          <span className="min-w-0 flex-1 text-foreground/70">
                            {entry.message}
                          </span>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <LeakMap />
    </Section>
  )
}
