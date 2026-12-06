import type { RoiInputs, RoiResult } from '../types/relay'

export const ROI_LIMITS = {
  monthlyOrders: { min: 20, max: 1000, step: 10 },
  avgOrderValue: { min: 2000, max: 100000, step: 1000 },
  leakRate: { min: 5, max: 25, step: 1 },
} as const

export function calculateRoi(input: RoiInputs): RoiResult {
  const leakedValue = input.monthlyOrders * input.avgOrderValue * (input.leakRate / 100)
  const cashSurfaced = leakedValue * 0.65
  const conversionLift = Math.min(32, Math.max(18, 18 + ((input.leakRate - 5) / 20) * 14))
  const hoursReclaimed =
    input.monthlyOrders * (5 / 60) +
    input.monthlyOrders * (input.leakRate / 100) * (15 / 60)

  return { leakedValue, cashSurfaced, conversionLift, hoursReclaimed }
}
