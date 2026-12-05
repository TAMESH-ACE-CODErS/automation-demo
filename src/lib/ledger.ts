import type { LedgerFilter, LedgerRecord } from '../types/relay'

export function matchesFilter(record: LedgerRecord, filter: LedgerFilter): boolean {
  switch (filter) {
    case 'all':
      return true
    case 'review':
      return record.status === 'review'
    case 'overdue':
      return record.status === 'overdue' || record.status === 'awaiting'
    case 'settled':
      return record.status === 'settled'
    default:
      return true
  }
}

export function filterCounts(records: LedgerRecord[]): Record<LedgerFilter, number> {
  return {
    all: records.length,
    review: records.filter((record) => matchesFilter(record, 'review')).length,
    overdue: records.filter((record) => matchesFilter(record, 'overdue')).length,
    settled: records.filter((record) => matchesFilter(record, 'settled')).length,
  }
}

export interface LedgerSummary {
  openValue: number
  reviewValue: number
  overdueValue: number
  settledValue: number
}

export function summarize(records: LedgerRecord[]): LedgerSummary {
  let openValue = 0
  let reviewValue = 0
  let overdueValue = 0
  let settledValue = 0

  for (const record of records) {
    if (record.status === 'settled') {
      settledValue += record.amount
      continue
    }
    openValue += record.amount
    if (record.status === 'review') reviewValue += record.amount
    if (record.status === 'overdue' || record.status === 'awaiting') overdueValue += record.amount
  }

  return { openValue, reviewValue, overdueValue, settledValue }
}

export function lineItemTotal(record: LedgerRecord): number {
  return record.lineItems.reduce((sum, item) => sum + item.qty * item.unitPrice, 0)
}
