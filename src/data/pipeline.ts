import type { PipelineStage } from '../types/ledger'

export const pipelineStages: PipelineStage[] = [
  {
    id: 'order',
    index: '01',
    name: 'Order',
    sublabel: 'Shop / Manual / WhatsApp capture',
    description: 'Every intake channel lands in the same order object with the same fields, the same validation and the same audit trail.',
    readout: [
      { label: 'EVENT', value: 'order.captured' },
      { label: 'PAYLOAD', value: '{ channel: "whatsapp", items: 3, customer: "Field Notes" }' },
      { label: 'LEDGER IMPACT', value: 'Order #1044 created · ₹2,18,000' },
      { label: 'DOWNSTREAM', value: 'Stock reservation queued' },
    ],
  },
  {
    id: 'stock',
    index: '02',
    name: 'Stock',
    sublabel: 'Reserve / Release',
    description: 'Reservation is transactional. Units are held against the order or released back to available stock without a spreadsheet in between.',
    readout: [
      { label: 'EVENT', value: 'stock.reserved' },
      { label: 'PAYLOAD', value: '{ sku: "FN-220", qty: 3, warehouse: "WH-01" }' },
      { label: 'LEDGER IMPACT', value: 'Reserved 3 units · available balance updated' },
      { label: 'DOWNSTREAM', value: 'Invoice draft generated' },
    ],
  },
  {
    id: 'invoice',
    index: '03',
    name: 'Invoice & Payment',
    sublabel: 'Auto-generated / Review required',
    description: 'The invoice inherits the order. Thresholds decide what is auto-approved and what needs a human signature before money moves.',
    readout: [
      { label: 'EVENT', value: 'invoice.review_required' },
      { label: 'PAYLOAD', value: '{ invoice: "INV-1044", amount: 218000, method: "UPI" }' },
      { label: 'LEDGER IMPACT', value: 'Payment link staged · WhatsApp dispatch pending approval' },
      { label: 'DOWNSTREAM', value: 'Dispatch held until approval' },
    ],
  },
  {
    id: 'dispatch',
    index: '04',
    name: 'Dispatch & Settlement',
    sublabel: 'Courier / Tracking / Reconciled',
    description: 'Courier events, payment settlement and the final receipt reconcile back into the same record. The ledger closes itself.',
    readout: [
      { label: 'EVENT', value: 'dispatch.reconciled' },
      { label: 'PAYLOAD', value: '{ courier: "BlueDart", awb: "BD-88213", settled: true }' },
      { label: 'LEDGER IMPACT', value: 'Courier charge reconciled · ledger closed' },
      { label: 'DOWNSTREAM', value: 'Receipt sent · order archived' },
    ],
  },
]
