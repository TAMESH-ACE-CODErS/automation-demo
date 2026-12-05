import { cn } from '../../lib/cn'
import type { OrderStatus } from '../../types/ledger'

const styles: Record<OrderStatus, string> = {
  PAID: 'border-ink bg-ink text-obsidian',
  REVIEW: 'border-ink text-ink',
  OVERDUE: 'border-dashed border-muted text-ink',
  AWAITING: 'border-hairline text-muted',
  PENDING: 'border-hairline text-muted',
}

const dotStyles: Record<OrderStatus, string> = {
  PAID: 'bg-obsidian',
  REVIEW: 'animate-pulse-dot bg-ink',
  OVERDUE: 'bg-muted',
  AWAITING: 'bg-muted',
  PENDING: 'bg-muted',
}

export function StatusPill({ status, className }: { status: OrderStatus; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[0.55rem] uppercase leading-none tracking-micro',
        styles[status],
        className,
      )}
    >
      <span className={cn('h-1 w-1 rounded-full', dotStyles[status])} />
      {status}
    </span>
  )
}
