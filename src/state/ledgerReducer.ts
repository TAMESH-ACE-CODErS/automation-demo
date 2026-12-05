import { initialOrders, SELECTED_ORDER_DEFAULT } from '../data/orders'
import { formatINR } from '../lib/format'
import type { LogChannel, LogEvent, Order, StageKey, StageState } from '../types/ledger'

export interface LedgerState {
  orders: Order[]
  selectedId: string
}

export type LedgerAction =
  | { type: 'SELECT_ORDER'; id: string }
  | { type: 'APPROVE_INVOICE'; id: string }
  | { type: 'SEND_PAYMENT_LINK'; id: string }
  | { type: 'MARK_SETTLED'; id: string }

export const initialLedgerState: LedgerState = {
  orders: initialOrders,
  selectedId: SELECTED_ORDER_DEFAULT,
}

let eventCounter = 0

function now(): string {
  return new Date().toLocaleTimeString('en-GB', { hour12: false })
}

function createEvent(channel: LogChannel, message: string): LogEvent {
  eventCounter += 1
  return {
    id: `live-${Date.now()}-${eventCounter}`,
    at: now(),
    channel,
    message,
  }
}

function setStage(order: Order, key: StageKey, state: StageState, detail: string): Order {
  return {
    ...order,
    stages: order.stages.map((stage) => (stage.key === key ? { ...stage, state, detail } : stage)),
  }
}

function updateOrder(state: LedgerState, id: string, update: (order: Order) => Order): LedgerState {
  return {
    ...state,
    orders: state.orders.map((order) => (order.id === id ? update(order) : order)),
  }
}

export function ledgerReducer(state: LedgerState, action: LedgerAction): LedgerState {
  switch (action.type) {
    case 'SELECT_ORDER':
      return { ...state, selectedId: action.id }

    case 'APPROVE_INVOICE':
      return updateOrder(state, action.id, (order) => {
        if (order.status !== 'REVIEW') return order
        let next = setStage(order, 'invoice', 'DONE', 'Approved · INV-' + order.id)
        next = setStage(next, 'dispatch', 'DONE', 'Dispatched · BD-88213')
        return {
          ...next,
          status: 'PAID',
          events: [
            createEvent('WHATSAPP', `Payment receipt INV-${order.id} sent · +91 •••• 4412`),
            createEvent('UPI', `${formatINR(order.amount)} settled · UTR 4426 8812 0044`),
            createEvent('SYSTEM', 'Dispatch released · AWB BD-88213'),
            ...next.events,
          ],
        }
      })

    case 'SEND_PAYMENT_LINK':
      return updateOrder(state, action.id, (order) => {
        if (order.status === 'PAID') return order
        const next = setStage(order, 'invoice', 'ACTIVE', 'Link sent · awaiting UPI')
        return {
          ...next,
          status: 'AWAITING',
          events: [
            createEvent('WHATSAPP', `Payment link UPIL-${order.id} sent · ${formatINR(order.amount)}`),
            createEvent('SYSTEM', 'Reminder scheduled · 24h'),
            ...next.events,
          ],
        }
      })

    case 'MARK_SETTLED':
      return updateOrder(state, action.id, (order) => {
        if (order.status === 'PAID') return order
        let next = setStage(order, 'invoice', 'DONE', 'Settled · UPI (demo)')
        next = setStage(next, 'dispatch', 'DONE', 'Dispatched · BD-88220')
        return {
          ...next,
          status: 'PAID',
          events: [
            createEvent('UPI', `${formatINR(order.amount)} settled · demo UTR 4426 9900 0071`),
            createEvent('WHATSAPP', 'Payment receipt sent · +91 •••• 4412'),
            ...next.events,
          ],
        }
      })

    default:
      return state
  }
}
