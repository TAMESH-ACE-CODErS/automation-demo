import { cn } from '../../lib/cn'
import type { LedgerStatus } from '../../types/relay'

const labels: Record<LedgerStatus, string> = {
  settled: 'SETTLED',
  review: 'NEEDS REVIEW',
  overdue: 'OVERDUE',
  awaiting: 'REMINDER SENT',
}

const styles: Record<LedgerStatus, string> = {
  settled: 'border-accent bg-accent text-white',
  review: 'border-accent bg-accent/5 text-accent',
  overdue: 'border-graphite/40 bg-paper text-graphite',
  awaiting: 'border-rule bg-paper text-graphite/70',
}

const dots: Record<LedgerStatus, string> = {
  settled: 'bg-white',
  review: 'bg-accent',
  overdue: 'bg-accent',
  awaiting: 'bg-graphite/40',
}

export function StatusPill({ status, className }: { status: LedgerStatus; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[0.52rem] uppercase leading-none tracking-micro',
        styles[status],
        className,
      )}
    >
      <span className={cn('h-1 w-1', dots[status])} />
      {labels[status]}
    </span>
  )
}
