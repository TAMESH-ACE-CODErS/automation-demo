const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

const plain = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })

export function formatINR(value: number): string {
  return inr.format(Math.round(value))
}

export function formatNumber(value: number): string {
  return plain.format(Math.round(value))
}

export function formatCompactINR(value: number): string {
  if (value >= 1_00_00_000) return `₹${(value / 1_00_00_000).toFixed(1)}Cr`
  if (value >= 1_00_000) return `₹${(value / 1_00_000).toFixed(1)}L`
  if (value >= 1_000) return `₹${(value / 1_000).toFixed(0)}K`
  return formatINR(value)
}

export function formatHours(value: number): string {
  return value >= 10 ? value.toFixed(0) : value.toFixed(1)
}
