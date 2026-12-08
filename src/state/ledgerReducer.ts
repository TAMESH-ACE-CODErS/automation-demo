import { ledgerRecords } from '../data/relayData'
import { formatINR } from '../lib/format'
import { lineItemTotal, matchesFilter } from '../lib/ledger'
import type {
  ActivityChannel,
  ActivityEntry,
  LedgerFilter,
  LedgerRecord,
  LedgerStatus,
} from '../types/relay'

export interface LedgerState {
  records: LedgerRecord[]
  selectedId: string
  filter: LedgerFilter
}

export interface LedgerRecordDraft {
  account: string
  amount: number
  status: LedgerStatus
  paymentState: string
  attentionReason: string
}

export type LedgerAction =
  | { type: 'SET_FILTER'; filter: LedgerFilter }
  | { type: 'SELECT_RECORD'; id: string }
  | { type: 'APPROVE_AND_SETTLE'; id: string }
  | { type: 'SEND_REMINDER'; id: string }
  | { type: 'RECORD_PAYMENT'; id: string }
  | { type: 'CREATE_RECORD'; draft: LedgerRecordDraft }
  | { type: 'UPDATE_RECORD'; id: string; draft: LedgerRecordDraft }
  | { type: 'DELETE_RECORD'; id: string }

export const initialLedgerState: LedgerState = {
  records: ledgerRecords,
  selectedId: 'ORD-1044',
  filter: 'all',
}

let activityCounter = 0

function now(): string {
  return new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false })
}

function createActivity(channel: ActivityChannel, message: string): ActivityEntry {
  activityCounter += 1
  return {
    id: `live-${Date.now()}-${activityCounter}`,
    at: now(),
    channel,
    message,
  }
}

function updateRecord(
  state: LedgerState,
  id: string,
  update: (record: LedgerRecord) => LedgerRecord,
): LedgerState {
  return {
    ...state,
    records: state.records.map((record) => (record.id === id ? update(record) : record)),
  }
}

export function ledgerReducer(state: LedgerState, action: LedgerAction): LedgerState {
  switch (action.type) {
    case 'SET_FILTER': {
      const visible = state.records.filter((record) => matchesFilter(record, action.filter))
      const keepSelection = visible.some((record) => record.id === state.selectedId)
      return {
        ...state,
        filter: action.filter,
        selectedId: keepSelection ? state.selectedId : (visible[0]?.id ?? state.selectedId),
      }
    }

    case 'SELECT_RECORD':
      return { ...state, selectedId: action.id }

    case 'APPROVE_AND_SETTLE':
      return updateRecord(state, action.id, (record) => {
        if (record.status !== 'review') return record
        return {
          ...record,
          status: 'settled',
          paymentState: 'UPI · settled · UTR 4426 8812 0044',
          attentionReason: undefined,
          activity: [
            createActivity('SYSTEM', `Invoice INV-${record.id.slice(4)} approved · amount confirmed`),
            createActivity('UPI', `${formatINR(record.amount)} received · UTR 4426 8812 0044`),
            createActivity('WHATSAPP', 'Receipt sent · WhatsApp'),
            ...record.activity,
          ],
        }
      })

    case 'SEND_REMINDER':
      return updateRecord(state, action.id, (record) => {
        if (record.status !== 'overdue') return record
        return {
          ...record,
          status: 'awaiting',
          paymentState: 'UPI link sent · awaiting payment',
          activity: [
            createActivity('WHATSAPP', `Payment reminder sent · ${formatINR(record.amount)}`),
            createActivity('SYSTEM', 'Follow-up scheduled · 24h'),
            ...record.activity,
          ],
        }
      })

    case 'RECORD_PAYMENT':
      return updateRecord(state, action.id, (record) => {
        if (record.status !== 'awaiting' && record.status !== 'overdue') return record
        return {
          ...record,
          status: 'settled',
          paymentState: 'UPI · settled · demo UTR 4426 9900 0071',
          attentionReason: undefined,
          activity: [
            createActivity('UPI', `${formatINR(record.amount)} recorded · demo settlement`),
            createActivity('WHATSAPP', 'Receipt sent · WhatsApp'),
            ...record.activity,
          ],
        }
      })

    case 'CREATE_RECORD': {
      const highest = state.records.reduce((max, record) => {
        const value = Number(record.id.split('-')[1])
        return Number.isFinite(value) ? Math.max(max, value) : max
      }, 1047)
      const id = `ORD-${highest + 1}`
      const { account, amount, status, paymentState, attentionReason } = action.draft
      const record: LedgerRecord = {
        id,
        account,
        amount,
        status,
        paymentState,
        attentionReason: status === 'settled' ? undefined : attentionReason.trim() || undefined,
        lineItems: [{ label: 'Order total', qty: 1, unitPrice: amount }],
        activity: [createActivity('SYSTEM', 'Record created · manual entry')],
      }
      return { ...state, records: [record, ...state.records], selectedId: id, filter: 'all' }
    }

    case 'UPDATE_RECORD':
      return updateRecord(state, action.id, (record) => {
        const { account, amount, status, paymentState, attentionReason } = action.draft
        const lineTotal = lineItemTotal(record)
        const lineItems =
          amount !== record.amount && lineTotal > 0
            ? record.lineItems.map((item) => ({
                ...item,
                unitPrice: Math.max(1, Math.round(item.unitPrice * (amount / lineTotal))),
              }))
            : record.lineItems
        return {
          ...record,
          account,
          amount,
          status,
          paymentState,
          attentionReason: status === 'settled' ? undefined : attentionReason.trim() || undefined,
          lineItems,
          activity: [createActivity('SYSTEM', 'Record updated · details edited'), ...record.activity],
        }
      })

    case 'DELETE_RECORD': {
      const records = state.records.filter((record) => record.id !== action.id)
      return {
        ...state,
        records,
        selectedId: state.selectedId === action.id ? (records[0]?.id ?? '') : state.selectedId,
      }
    }

    default:
      return state
  }
}
