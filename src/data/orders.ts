import type { Order } from '../types/ledger'

export const initialOrders: Order[] = [
  {
    id: '1042',
    customer: 'Kiln & Co.',
    amount: 124000,
    status: 'PAID',
    inWorkbench: true,
    stages: [
      { key: 'order', state: 'DONE', detail: 'Captured · WhatsApp' },
      { key: 'stock', state: 'DONE', detail: 'Reserved · 2 units' },
      { key: 'invoice', state: 'DONE', detail: 'Paid · UPI' },
      { key: 'dispatch', state: 'DONE', detail: 'Delivered · BD-88104' },
    ],
    events: [
      { id: 'e-1042-1', at: '09:12:04', channel: 'SYSTEM', message: 'Order captured · WhatsApp · 2 items' },
      { id: 'e-1042-2', at: '09:14:22', channel: 'SYSTEM', message: 'Stock reserved · WH-01' },
      { id: 'e-1042-3', at: '11:02:18', channel: 'UPI', message: '₹1,24,000 settled · UTR 8841 2200 1190' },
      { id: 'e-1042-4', at: '16:40:02', channel: 'COURIER', message: 'Delivered · AWB BD-88104' },
    ],
  },
  {
    id: '1043',
    customer: 'Atelier North',
    amount: 86000,
    status: 'PAID',
    inWorkbench: true,
    stages: [
      { key: 'order', state: 'DONE', detail: 'Captured · Shop' },
      { key: 'stock', state: 'DONE', detail: 'Reserved · 1 unit' },
      { key: 'invoice', state: 'DONE', detail: 'Paid · UPI' },
      { key: 'dispatch', state: 'DONE', detail: 'Delivered · BD-88122' },
    ],
    events: [
      { id: 'e-1043-1', at: '10:02:11', channel: 'SYSTEM', message: 'Order captured · Shop · 1 item' },
      { id: 'e-1043-2', at: '10:03:48', channel: 'SYSTEM', message: 'Stock reserved · WH-01' },
      { id: 'e-1043-3', at: '12:18:33', channel: 'UPI', message: '₹86,000 settled · UTR 8841 2200 1288' },
      { id: 'e-1043-4', at: '15:22:09', channel: 'COURIER', message: 'Delivered · AWB BD-88122' },
    ],
  },
  {
    id: '1044',
    customer: 'Field Notes',
    amount: 218000,
    status: 'REVIEW',
    inWorkbench: true,
    stages: [
      { key: 'order', state: 'DONE', detail: 'Received · WhatsApp' },
      { key: 'stock', state: 'DONE', detail: 'Reserved · 3 units' },
      { key: 'invoice', state: 'ACTIVE', detail: 'Review required' },
      { key: 'dispatch', state: 'PENDING', detail: 'Held for approval' },
    ],
    events: [
      { id: 'e-1044-1', at: '13:22:41', channel: 'SYSTEM', message: 'Order received · WhatsApp · 3 items' },
      { id: 'e-1044-2', at: '13:23:05', channel: 'SYSTEM', message: 'Stock reserved · WH-01 · 3 units' },
      { id: 'e-1044-3', at: '13:23:40', channel: 'SYSTEM', message: 'Invoice INV-1044 generated · ₹2,18,000' },
      { id: 'e-1044-4', at: '13:24:02', channel: 'SYSTEM', message: 'Manual sign-off required · amount above threshold' },
    ],
  },
  {
    id: '1045',
    customer: 'Meridian',
    amount: 348000,
    status: 'PAID',
    inWorkbench: true,
    stages: [
      { key: 'order', state: 'DONE', detail: 'Captured · Manual' },
      { key: 'stock', state: 'DONE', detail: 'Reserved · 6 units' },
      { key: 'invoice', state: 'DONE', detail: 'Paid · UPI' },
      { key: 'dispatch', state: 'DONE', detail: 'Delivered · BD-88140' },
    ],
    events: [
      { id: 'e-1045-1', at: '08:44:19', channel: 'SYSTEM', message: 'Order captured · Manual · 6 items' },
      { id: 'e-1045-2', at: '08:46:02', channel: 'SYSTEM', message: 'Stock reserved · WH-02' },
      { id: 'e-1045-3', at: '09:58:37', channel: 'UPI', message: '₹3,48,000 settled · UTR 8841 2200 1331' },
      { id: 'e-1045-4', at: '14:10:55', channel: 'COURIER', message: 'Delivered · AWB BD-88140' },
    ],
  },
  {
    id: '1046',
    customer: 'Studio Nine',
    amount: 74000,
    status: 'OVERDUE',
    inWorkbench: false,
    dueLabel: 'OVERDUE 4D',
    stages: [
      { key: 'order', state: 'DONE', detail: 'Captured · Shop' },
      { key: 'stock', state: 'DONE', detail: 'Reserved · 2 units' },
      { key: 'invoice', state: 'BLOCKED', detail: 'Payment overdue 4 days' },
      { key: 'dispatch', state: 'PENDING', detail: 'Awaiting settlement' },
    ],
    events: [
      { id: 'e-1046-1', at: '4D AGO', channel: 'SYSTEM', message: 'Invoice INV-1046 sent · ₹74,000' },
      { id: 'e-1046-2', at: '2D AGO', channel: 'WHATSAPP', message: 'Reminder dispatched · no response' },
      { id: 'e-1046-3', at: '1D AGO', channel: 'SYSTEM', message: 'Flagged overdue · dispatch held' },
    ],
  },
]

export const SELECTED_ORDER_DEFAULT = '1044'
