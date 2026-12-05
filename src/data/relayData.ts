import type {
  EngagementTier,
  IntegrationNode,
  LedgerRecord,
  RoiInputs,
  WorkflowStage,
} from '../types/relay'

export const workflowStages: WorkflowStage[] = [
  {
    id: 'order',
    index: '01',
    name: 'Order',
    sublabel: 'Shop / WhatsApp / manual intake',
    automates:
      'Every intake channel lands in one order object with the same line items, client record and payment terms. Nothing is re-typed from a chat thread.',
    humanReview:
      'Price overrides, credit terms and missing client details wait for a person before the order is confirmed.',
    impact:
      'Inquiry-to-quote drops from hours to minutes. A confirmed order exists once, not in three places.',
  },
  {
    id: 'stock',
    index: '02',
    name: 'Stock',
    sublabel: 'Reserve / release',
    automates:
      'Units reserve against the order in the same transaction. Cancellations and reversals release them back to available stock.',
    humanReview:
      'Short picks, damaged units and partial fulfilment need a decision on split or substitute.',
    impact:
      'No overselling. Dispatch promises stay honest because availability is the ledger, not a separate register.',
  },
  {
    id: 'invoice',
    index: '03',
    name: 'Invoice',
    sublabel: 'Auto-generated / review required',
    automates:
      'The invoice inherits the order lines, tax fields and payment terms. A UPI payment link is created with it.',
    humanReview:
      'Amount mismatches, missing tax fields and invoices above a threshold wait for approval with a stated reason.',
    impact:
      'Billing happens the same day. Exceptions surface instead of quietly delaying the invoice.',
  },
  {
    id: 'settlement',
    index: '04',
    name: 'Settlement',
    sublabel: 'UPI / bank / courier reconciliation',
    automates:
      'Incoming payments match against the open invoice. Courier events and charges reconcile back to the same record, then a receipt goes out.',
    humanReview:
      'Partial payments, disputed courier charges and overdue follow-ups still need a human.',
    impact:
      'Cash closes itself. Only genuine gaps need chasing, which is where follow-up speed converts.',
  },
]

export const integrationNodes: IntegrationNode[] = [
  {
    id: 'orders',
    label: 'Orders',
    endpoint: 'POST /v1/orders',
    status: '200 OK',
    latency: 38,
    syncStatus: 'Live · last event 12s ago',
    retry: '3 retries · exponential backoff · idempotent by order id',
    eventLog: [
      'order.captured · ORD-1047 · channel=whatsapp',
      'payload { items: 2, account: "Copperline", amount: 96500 }',
      'response { id: "ord_1047", state: "received" }',
    ],
  },
  {
    id: 'inventory',
    label: 'Inventory',
    endpoint: 'POST /v1/stock/reserve',
    status: '200 OK',
    latency: 24,
    syncStatus: 'Live · last event 41s ago',
    retry: '3 retries · reservation released automatically on failure',
    eventLog: [
      'stock.reserved · ORD-1047 · sku=CF-90 · qty=50',
      'payload { warehouse: "WH-01", order: "ORD-1047" }',
      'response { reserved: 50, available: 210 }',
    ],
  },
  {
    id: 'ledger',
    label: 'Invoices & UPI / Bank',
    endpoint: 'POST /v1/reconcile-invoice',
    status: '200 OK',
    latency: 42,
    syncStatus: 'Live · last event 8s ago',
    retry: '5 retries · deduplicated by invoice id · webhook fallback',
    eventLog: [
      'invoice.generated · INV-1044 · amount=218000',
      'upi.link_created · upi://pay?pa=relay@bank&am=218000',
      'whatsapp.dispatch · queued · template=payment_request',
    ],
  },
  {
    id: 'dispatch',
    label: 'Dispatch / Receipts',
    endpoint: 'GET /v1/courier/track',
    status: '200 OK',
    latency: 61,
    syncStatus: 'Live · last event 3m ago',
    retry: '2 retries · webhook fallback for carrier delays',
    eventLog: [
      'courier.poll · AWB BD-88213 · ORD-1044',
      'response { status: "in_transit", eta: "2026-12-07" }',
      'receipt.queued · channel=whatsapp · after settlement',
    ],
  },
]

export const ledgerRecords: LedgerRecord[] = [
  {
    id: 'ORD-1042',
    account: 'Kiln & Co.',
    amount: 124000,
    status: 'settled',
    paymentState: 'UPI · settled · UTR 8841 2200 1190',
    lineItems: [
      { label: 'Glazed tile set', qty: 20, unitPrice: 4600 },
      { label: 'Kiln service', qty: 1, unitPrice: 32000 },
    ],
    activity: [
      { id: 'a-1042-1', at: '09:12', channel: 'SYSTEM', message: 'Order captured · WhatsApp · 2 lines' },
      { id: 'a-1042-2', at: '09:14', channel: 'SYSTEM', message: 'Stock reserved · WH-01' },
      { id: 'a-1042-3', at: '11:02', channel: 'UPI', message: '₹1,24,000 received · UTR 8841 2200 1190' },
      { id: 'a-1042-4', at: '16:40', channel: 'COURIER', message: 'Delivered · AWB BD-88104 · receipt sent' },
    ],
  },
  {
    id: 'ORD-1043',
    account: 'Atelier North',
    amount: 86000,
    status: 'settled',
    paymentState: 'UPI · settled · UTR 8841 2200 1288',
    lineItems: [
      { label: 'Studio shelving', qty: 4, unitPrice: 18000 },
      { label: 'Install & finish', qty: 1, unitPrice: 14000 },
    ],
    activity: [
      { id: 'a-1043-1', at: '10:02', channel: 'SYSTEM', message: 'Order captured · Shop · 2 lines' },
      { id: 'a-1043-2', at: '10:03', channel: 'SYSTEM', message: 'Stock reserved · WH-01' },
      { id: 'a-1043-3', at: '12:18', channel: 'UPI', message: '₹86,000 received · UTR 8841 2200 1288' },
      { id: 'a-1043-4', at: '15:22', channel: 'COURIER', message: 'Delivered · AWB BD-88122' },
    ],
  },
  {
    id: 'ORD-1044',
    account: 'Field Notes',
    amount: 218000,
    status: 'review',
    paymentState: 'UPI link staged · not sent',
    attentionReason: 'Invoice total does not match the revised quantity on the picking sheet.',
    lineItems: [
      { label: 'Linen-bound journals', qty: 300, unitPrice: 620 },
      { label: 'Foil blocking', qty: 300, unitPrice: 80 },
      { label: 'Freight', qty: 1, unitPrice: 8000 },
    ],
    activity: [
      { id: 'a-1044-1', at: '13:22', channel: 'SYSTEM', message: 'Order received · WhatsApp · 3 lines' },
      { id: 'a-1044-2', at: '13:23', channel: 'SYSTEM', message: 'Stock reserved · WH-01 · 300 units' },
      { id: 'a-1044-3', at: '13:23', channel: 'SYSTEM', message: 'Invoice INV-1044 generated · ₹2,18,000' },
      { id: 'a-1044-4', at: '13:24', channel: 'SYSTEM', message: 'Manual sign-off required · quantity revision' },
    ],
  },
  {
    id: 'ORD-1045',
    account: 'Meridian',
    amount: 348000,
    status: 'settled',
    paymentState: 'UPI · settled · UTR 8841 2200 1331',
    lineItems: [
      { label: 'Modular desk units', qty: 6, unitPrice: 52000 },
      { label: 'Delivery & install', qty: 1, unitPrice: 36000 },
    ],
    activity: [
      { id: 'a-1045-1', at: '08:44', channel: 'SYSTEM', message: 'Order captured · Manual · 2 lines' },
      { id: 'a-1045-2', at: '08:46', channel: 'SYSTEM', message: 'Stock reserved · WH-02' },
      { id: 'a-1045-3', at: '09:58', channel: 'UPI', message: '₹3,48,000 received · UTR 8841 2200 1331' },
      { id: 'a-1045-4', at: '14:10', channel: 'COURIER', message: 'Delivered · AWB BD-88140' },
    ],
  },
  {
    id: 'ORD-1046',
    account: 'Studio Nine',
    amount: 74000,
    status: 'overdue',
    paymentState: 'Bank transfer · not received',
    attentionReason: 'Payment overdue by 4 days · dispatch is held until settlement.',
    daysOverdue: 4,
    lineItems: [
      { label: 'Prototype run', qty: 1, unitPrice: 58000 },
      { label: 'Tooling', qty: 1, unitPrice: 16000 },
    ],
    activity: [
      { id: 'a-1046-1', at: '4d ago', channel: 'SYSTEM', message: 'Invoice INV-1046 sent · ₹74,000' },
      { id: 'a-1046-2', at: '2d ago', channel: 'WHATSAPP', message: 'Reminder sent · no response' },
      { id: 'a-1046-3', at: '1d ago', channel: 'SYSTEM', message: 'Flagged overdue · dispatch held' },
    ],
  },
  {
    id: 'ORD-1047',
    account: 'Copperline',
    amount: 96500,
    status: 'review',
    paymentState: 'UPI link staged · not sent',
    attentionReason: 'GST number missing on the invoice · cannot be filed as issued.',
    lineItems: [
      { label: 'Copper fittings', qty: 50, unitPrice: 1500 },
      { label: 'Fabrication', qty: 1, unitPrice: 21500 },
    ],
    activity: [
      { id: 'a-1047-1', at: '14:05', channel: 'SYSTEM', message: 'Order received · WhatsApp · 2 lines' },
      { id: 'a-1047-2', at: '14:06', channel: 'SYSTEM', message: 'Stock reserved · WH-02 · 50 units' },
      { id: 'a-1047-3', at: '14:06', channel: 'SYSTEM', message: 'Invoice held · missing GST field' },
    ],
  },
]

export const roiDefaults: RoiInputs = {
  monthlyOrders: 160,
  avgOrderValue: 15000,
  leakRate: 10,
}

export const engagementTiers: EngagementTier[] = [
  {
    index: '01',
    name: 'Starter Workflow & Payment Link Setup',
    price: '₹4,000 – ₹8,000',
    turnaround: '48–72 hours',
    summary: 'A clean front door with instant payment triggers.',
    items: [
      'Mobile-first inquiry page',
      'Structured intake and qualification',
      'WhatsApp payment and invoice links',
    ],
  },
  {
    index: '02',
    name: 'Custom Operations & Reconciliation Build',
    price: '₹18,000 – ₹45,000+',
    turnaround: 'Scoped per workflow',
    summary: 'The full order-to-payment ledger for your operation.',
    items: [
      'Order, inventory and invoice ledger',
      'Automated reminders and exception queue',
      'React, FastAPI, Sheets or database',
    ],
  },
]
