import type { RoiInputs, RoiResult } from '../types/ledger'

export const ROI_DEFAULTS: RoiInputs = {
  monthlyOrders: 160,
  avgTicket: 15000,
  leakageRate: 10,
}

export const ROI_LIMITS = {
  monthlyOrders: { min: 20, max: 1000, step: 10 },
  avgTicket: { min: 2000, max: 100000, step: 1000 },
  leakageRate: { min: 5, max: 25, step: 1 },
} as const

export function calculateRoi(input: RoiInputs): RoiResult {
  const leakedValue = input.monthlyOrders * input.avgTicket * (input.leakageRate / 100)
  const recoveredProfit = leakedValue * 0.65
  const adminHours =
    input.monthlyOrders * (5 / 60) +
    input.monthlyOrders * (input.leakageRate / 100) * (15 / 60)
  const conversionLift = Math.min(32, Math.max(18, 18 + ((input.leakageRate - 5) / 20) * 14))

  return { leakedValue, recoveredProfit, adminHours, conversionLift }
}
