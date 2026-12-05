export type LedgerStatus = 'review' | 'overdue' | 'awaiting' | 'settled'

export type LedgerFilter = 'all' | 'review' | 'overdue' | 'settled'

export type ActivityChannel = 'SYSTEM' | 'WHATSAPP' | 'UPI' | 'BANK' | 'COURIER'

export interface LineItem {
  label: string
  qty: number
  unitPrice: number
}

export interface ActivityEntry {
  id: string
  at: string
  channel: ActivityChannel
  message: string
}

export interface LedgerRecord {
  id: string
  account: string
  amount: number
  status: LedgerStatus
  paymentState: string
  attentionReason?: string
  daysOverdue?: number
  lineItems: LineItem[]
  activity: ActivityEntry[]
}

export interface WorkflowStage {
  id: string
  index: string
  name: string
  sublabel: string
  automates: string
  humanReview: string
  impact: string
}

export interface IntegrationNode {
  id: string
  label: string
  endpoint: string
  status: string
  latency: number
  syncStatus: string
  retry: string
  eventLog: string[]
}

export interface RoiInputs {
  monthlyOrders: number
  avgOrderValue: number
  leakRate: number
}

export interface RoiResult {
  leakedValue: number
  cashUnlocked: number
  conversionLift: number
  hoursReclaimed: number
}

export interface EngagementTier {
  index: string
  name: string
  price: string
  turnaround: string
  summary: string
  items: string[]
}

export interface LeadBrief {
  name: string
  businessType: string
  bottleneck: string
}
