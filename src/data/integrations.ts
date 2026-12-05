import type { IntegrationNode } from '../types/ledger'

export const integrationNodes: IntegrationNode[] = [
  {
    id: 'shop',
    label: 'SHOP',
    sublabel: 'ORDERS',
    method: 'POST',
    endpoint: '/v1/orders',
    status: 200,
    latency: 38,
    event: 'Order captured → relay core',
    lines: [
      { label: 'REQ ID', value: 'req_9f2a·shop' },
      { label: 'BODY', value: '{ order: 1044, channel: "whatsapp", items: 3 }' },
      { label: 'RESPONSE', value: '{ id: "ord_1044", state: "received" }' },
    ],
  },
  {
    id: 'stock',
    label: 'STOCK',
    sublabel: 'MOVEMENTS',
    method: 'POST',
    endpoint: '/v1/stock/reserve',
    status: 200,
    latency: 24,
    event: '3 units reserved · WH-01',
    lines: [
      { label: 'REQ ID', value: 'req_9f2a·stock' },
      { label: 'BODY', value: '{ sku: "FN-220", qty: 3, order: 1044 }' },
      { label: 'RESPONSE', value: '{ reserved: 3, available: 41 }' },
    ],
  },
  {
    id: 'ledger',
    label: 'LEDGER',
    sublabel: 'INVOICES & UPI',
    method: 'POST',
    endpoint: '/v1/reconcile-invoice',
    status: 200,
    latency: 42,
    event: 'WhatsApp Payment Link Dispatched',
    lines: [
      { label: 'REQ ID', value: 'req_9f2a·ledger' },
      { label: 'BODY', value: '{ invoice: "INV-1044", amount: 218000, upi: true }' },
      { label: 'RESPONSE', value: '{ link: "upi://pay?pa=relay@bank", whatsapp: "sent" }' },
    ],
  },
  {
    id: 'courier',
    label: 'COURIER',
    sublabel: 'TRACKING',
    method: 'GET',
    endpoint: '/v1/courier/track',
    status: 200,
    latency: 61,
    event: 'AWB BD-88213 · in transit',
    lines: [
      { label: 'REQ ID', value: 'req_9f2a·courier' },
      { label: 'QUERY', value: '?awb=BD-88213&order=1044' },
      { label: 'RESPONSE', value: '{ status: "in_transit", eta: "2026-12-07" }' },
    ],
  },
]
