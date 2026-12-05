export type OrderStatus = 'PAID' | 'REVIEW' | 'OVERDUE' | 'AWAITING' | 'PENDING'

export type StageKey = 'order' | 'stock' | 'invoice' | 'dispatch'

export type StageState = 'DONE' | 'ACTIVE' | 'PENDING' | 'BLOCKED'

export interface Stage {
  key: StageKey
  state: StageState
  detail: string
}

export type LogChannel = 'WHATSAPP' | 'SYSTEM' | 'UPI' | 'COURIER'

export interface LogEvent {
  id: string
  at: string
  channel: LogChannel
  message: string
}

export interface Order {
  id: string
  customer: string
  amount: number
  status: OrderStatus
  inWorkbench: boolean
  dueLabel?: string
  stages: Stage[]
  events: LogEvent[]
}

export interface PipelineStage {
  id: string
  index: string
  name: string
  sublabel: string
  description: string
  readout: Array<{ label: string; value: string }>
}

export interface IntegrationNode {
  id: string
  label: string
  sublabel: string
  method: 'POST' | 'GET'
  endpoint: string
  status: number
  latency: number
  event: string
  lines: Array<{ label: string; value: string }>
}

export interface RoiInputs {
  monthlyOrders: number
  avgTicket: number
  leakageRate: number
}

export interface RoiResult {
  leakedValue: number
  recoveredProfit: number
  adminHours: number
  conversionLift: number
}

export interface LeadBrief {
  name: string
  businessType: string
  bottleneck: string
}
