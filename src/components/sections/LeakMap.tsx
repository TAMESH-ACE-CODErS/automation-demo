import { useState } from 'react'
import { motion } from 'framer-motion'
import { EASE } from '@/lib/motion'
import { formatINR } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useLedger } from '@/state/LedgerProvider'
import type { LedgerStatus } from '@/types/relay'

const statusMeta: Record<LedgerStatus, { label: string; bar: string }> = {
  overdue: { label: 'Overdue', bar: 'bg-destructive' },
  review: { label: 'Needs review', bar: 'bg-warning' },
  awaiting: { label: 'Awaiting payment', bar: 'bg-warning/50' },
  settled: { label: 'Settled', bar: 'bg-success' },
}

const shareOrder: LedgerStatus[] = ['overdue', 'awaiting', 'review']

const statusRank: Record<LedgerStatus, number> = {
  overdue: 0,
  awaiting: 1,
  review: 2,
  settled: 3,
}

type SortMode = 'value' | 'status'

export function LeakMap() {
  const { records, selectedId, dispatch } = useLedger()
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [sort, setSort] = useState<SortMode>('value')

  const open = records
    .filter((record) => record.status !== 'settled')
    .sort((a, b) =>
      sort === 'value'
        ? b.amount - a.amount
        : statusRank[a.status] - statusRank[b.status] || b.amount - a.amount,
    )
  const max = Math.max(...open.map((record) => record.amount), 1)
  const openValue = open.reduce((sum, record) => sum + record.amount, 0)
  const overdueValue = open
    .filter((record) => record.status === 'overdue' || record.status === 'awaiting')
    .reduce((sum, record) => sum + record.amount, 0)

  const shares = shareOrder.map((status) => {
    const value = open
      .filter((record) => record.status === status)
      .reduce((sum, record) => sum + record.amount, 0)
    return { status, value, share: openValue > 0 ? (value / openValue) * 100 : 0 }
  })

  const inspected = open.find((record) => record.id === (hoveredId ?? selectedId)) ?? open[0]

  function inspect(id: string) {
    dispatch({ type: 'SET_FILTER', filter: 'all' })
    dispatch({ type: 'SELECT_RECORD', id })
  }

  return (
    <div id="leak-map" className="mt-10 border-t border-border pt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="text-lg tracking-tight text-foreground">Where cash is stuck.</h3>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-0.5 rounded-md bg-muted p-0.5 text-xs">
            {(['value', 'status'] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={sort === option}
                onClick={() => setSort(option)}
                className={cn(
                  'relative rounded px-2 py-1 capitalize transition-colors duration-150',
                  sort === option ? 'text-foreground' : 'text-foreground/60 hover:text-foreground',
                )}
              >
                {sort === option ? (
                  <motion.span
                    layoutId="leak-sort"
                    className="absolute inset-0 rounded bg-background shadow-hairline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10">{option}</span>
              </button>
            ))}
          </div>
          <p className="font-mono text-sm text-foreground/60 tabular-nums">
            {formatINR(openValue)} open · {formatINR(overdueValue)} overdue
          </p>
        </div>
      </div>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground/70">
        Every open record as a bar, sized by value. Approve, remind or settle a record and the map
        updates. Tap a bar to inspect that record.
      </p>

      <motion.div
        className="mt-5 flex h-2 w-full origin-left overflow-hidden bg-muted"
        role="img"
        aria-label="Share of open value by payment status"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        {shares.map(({ status, share }) =>
          share > 0 ? (
            <span
              key={status}
              className={cn(statusMeta[status].bar, 'transition-[width] duration-200')}
              style={{ width: `${share}%` }}
            />
          ) : null,
        )}
      </motion.div>
      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-foreground/60">
        {shares.map(({ status, value }) => (
          <span key={status} className="flex items-center gap-1.5">
            <span className={cn('h-2 w-2', statusMeta[status].bar)} aria-hidden="true" />
            {statusMeta[status].label} {formatINR(value)}
          </span>
        ))}
      </div>

      <p
        aria-live="polite"
        className="mt-2 min-h-[1rem] font-mono text-xs text-foreground/60 tabular-nums"
      >
        {inspected
          ? `${inspected.id} · ${inspected.account} · ${statusMeta[inspected.status].label} · ${formatINR(inspected.amount)}`
          : 'Nothing open.'}
      </p>

      <div className="mt-4 border-y border-border">
        {open.map((record) => (
          <motion.button
            key={record.id}
            layout
            transition={{ layout: { duration: 0.25, ease: EASE } }}
            type="button"
            onClick={() => inspect(record.id)}
            onMouseEnter={() => setHoveredId(record.id)}
            onMouseLeave={() => setHoveredId(null)}
            onFocus={() => setHoveredId(record.id)}
            onBlur={() => setHoveredId(null)}
            aria-pressed={record.id === selectedId}
            className={cn(
              'grid w-full grid-cols-[86px_minmax(0,1fr)] items-center gap-3 border-b border-border px-4 py-3 text-left transition-colors duration-150 last:border-b-0 sm:grid-cols-[96px_minmax(0,1fr)_120px]',
              record.id === selectedId ? 'bg-highlight' : 'hover:bg-muted/50',
            )}
          >
            <span className="font-mono text-xs text-foreground/60">{record.id}</span>
            <span className="min-w-0">
              <span className="flex items-baseline justify-between gap-3">
                <span className="truncate text-sm text-foreground">{record.account}</span>
                <span className="font-mono text-xs text-foreground/70 sm:hidden">
                  {formatINR(record.amount)}
                </span>
              </span>
              <span className="mt-1.5 block h-1.5 w-full bg-muted">
                <motion.span
                  className={cn('block h-full', statusMeta[record.status].bar)}
                  initial={{ width: 0 }}
                  animate={{ width: `${(record.amount / max) * 100}%` }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
              </span>
            </span>
            <span className="hidden text-right sm:block">
              <span className="block font-mono text-sm text-foreground tabular-nums">
                {formatINR(record.amount)}
              </span>
              <span className="block text-xs text-foreground/50">
                {statusMeta[record.status].label}
              </span>
            </span>
          </motion.button>
        ))}
        {open.length === 0 ? (
          <p className="px-4 py-8 text-sm text-foreground/60">
            Nothing open. Every record is settled.
          </p>
        ) : null}
      </div>
    </div>
  )
}
