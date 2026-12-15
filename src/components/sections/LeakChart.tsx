import { useState } from 'react'
import { motion } from 'framer-motion'
import { formatCompactINR, formatINR } from '@/lib/format'
import { EASE } from '@/lib/motion'

const MONTHS = 8
const BAR_DURATION = 0.22

interface LeakChartProps {
  leakedValue: number
  cashSurfaced: number
}

export function LeakChart({ leakedValue, cashSurfaced }: LeakChartProps) {
  const [activeIndex, setActiveIndex] = useState(MONTHS - 1)

  const recoveryRate = leakedValue > 0 ? cashSurfaced / leakedValue : 0.65
  const weights = Array.from({ length: MONTHS }, (_, index) => 0.7 + (0.3 * index) / (MONTHS - 1))
  const months = weights.map((weight, index) => {
    const leaked = leakedValue * weight
    const recovered = leaked * recoveryRate
    return { index, leaked, recovered, atRisk: leaked - recovered }
  })
  const max = Math.max(...months.map((month) => month.leaked), 1)
  const active = months[activeIndex]

  const width = 640
  const height = 300
  const plot = { x: 8, y: 16, w: 624, h: 208 }
  const column = plot.w / MONTHS
  const barWidth = column * 0.5
  const baseY = plot.y + plot.h

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border pb-3">
        <span className="text-sm text-foreground/70">Month {activeIndex + 1} exposure</span>
        <span className="font-mono text-sm text-foreground tabular-nums">
          {formatINR(active.leaked)} leaked · {formatINR(active.recovered)} recovered
        </span>
        <span className="font-mono text-sm text-primary tabular-nums">
          {formatINR(active.atRisk)} at risk
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Monthly leak exposure, recovered cash and cash still at risk"
        className="mt-4 block h-auto w-full"
      >
        {[0, 0.5, 1].map((tick) => {
          const y = baseY - tick * plot.h
          return (
            <g key={tick}>
              <line
                x1={plot.x}
                y1={y}
                x2={plot.x + plot.w}
                y2={y}
                stroke="#EAEAEA"
                strokeWidth="1"
              />
              <text
                x={plot.x}
                y={y - 6}
                fontFamily="Inter Variable, sans-serif"
                fontSize="10"
                fill="#525252"
                opacity="0.45"
              >
                {formatCompactINR(max * tick)}
              </text>
            </g>
          )
        })}

        {months.map((month) => {
          const x = plot.x + month.index * column + (column - barWidth) / 2
          const recoveredHeight = (month.recovered / max) * plot.h
          const atRiskHeight = (month.atRisk / max) * plot.h
          const isActive = month.index === activeIndex
          return (
            <g
              key={month.index}
              role="button"
              tabIndex={0}
              aria-label={`Month ${month.index + 1}: ${formatINR(month.leaked)} leaked, ${formatINR(month.atRisk)} at risk`}
              onClick={() => setActiveIndex(month.index)}
              onMouseEnter={() => setActiveIndex(month.index)}
              onFocus={() => setActiveIndex(month.index)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  setActiveIndex(month.index)
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x={plot.x + month.index * column}
                y={plot.y}
                width={column}
                height={plot.h}
                fill="transparent"
              />
              <motion.rect
                x={x}
                width={barWidth}
                fill="#171717"
                initial={false}
                animate={{
                  y: baseY - recoveredHeight,
                  height: recoveredHeight,
                  opacity: isActive ? 1 : 0.5,
                }}
                transition={{ duration: BAR_DURATION, ease: EASE }}
              />
              <motion.rect
                x={x}
                width={barWidth}
                fill="#525252"
                initial={false}
                animate={{
                  y: baseY - recoveredHeight - atRiskHeight,
                  height: atRiskHeight,
                  opacity: isActive ? 0.9 : 0.3,
                }}
                transition={{ duration: BAR_DURATION, ease: EASE }}
              />
              {isActive ? (
                <line
                  x1={x - 4}
                  y1={baseY}
                  x2={x + barWidth + 4}
                  y2={baseY}
                  stroke="#171717"
                  strokeWidth="1.5"
                />
              ) : null}
              <text
                x={plot.x + month.index * column + column / 2}
                y={height - 32}
                textAnchor="middle"
                fontFamily="Inter Variable, sans-serif"
                fontSize="10"
                fill="#525252"
                opacity={isActive ? 1 : 0.4}
              >
                M{month.index + 1}
              </text>
            </g>
          )
        })}

        <line
          x1={plot.x}
          y1={baseY}
          x2={plot.x + plot.w}
          y2={baseY}
          stroke="#A3A3A3"
          opacity="0.25"
        />
      </svg>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-foreground/70">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 bg-foreground" aria-hidden="true" /> Recovered
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 bg-foreground/20" aria-hidden="true" /> At risk
        </span>
        <span>Tap or focus a month to inspect it.</span>
      </div>
    </div>
  )
}
