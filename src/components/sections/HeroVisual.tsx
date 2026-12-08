import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '@/lib/motion'

const nodes = [
  {
    id: 'inquiry',
    label: 'Inquiry',
    metric: '14 waiting',
    detail: 'WhatsApp / web / shop · 21ms',
    x: 30,
    y: 40,
    value: 62,
  },
  {
    id: 'order',
    label: 'Order',
    metric: '38 units held',
    detail: 'Stock reserved against the order · 24ms',
    x: 340,
    y: 40,
    value: 78,
  },
  {
    id: 'invoice',
    label: 'Invoice',
    metric: '6 queued',
    detail: 'Invoice + UPI link staged · 42ms',
    x: 30,
    y: 252,
    value: 48,
  },
  {
    id: 'payment',
    label: 'Payment',
    metric: '₹74,000 settled',
    detail: 'UPI matched · receipt sent · 18ms',
    x: 340,
    y: 252,
    value: 88,
  },
] as const

const hub = { x: 260, y: 180 }
const box = { w: 150, h: 68 }

export function HeroVisual() {
  const [active, setActive] = useState<string>('payment')
  const reduceMotion = useReducedMotion()
  const activeNode = nodes.find((node) => node.id === active) ?? nodes[0]

  return (
    <div className="border border-border bg-card">
      <svg
        viewBox="0 0 520 360"
        role="img"
        aria-label="Relay automation flow across inquiry, order, invoice and payment nodes"
        className="block h-auto w-full"
      >
        {nodes.map((node) => {
          const cx = node.x + box.w / 2
          const cy = node.y + box.h / 2
          const isActive = node.id === active
          return (
            <motion.path
              key={node.id}
              d={`M${hub.x} ${hub.y} L${cx} ${cy}`}
              fill="none"
              stroke={isActive ? '#1E5A48' : '#E8E5DE'}
              strokeWidth={isActive ? 1.5 : 1}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, ease: EASE }}
            />
          )
        })}

        <circle cx={hub.x} cy={hub.y} r="46" fill="#FAF9F6" />
        <motion.circle
          cx={hub.x}
          cy={hub.y}
          r="40"
          fill="none"
          stroke="#1E5A48"
          strokeWidth="1"
          animate={reduceMotion ? undefined : { opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <rect
          x={hub.x - 13}
          y={hub.y - 13}
          width="26"
          height="26"
          fill="none"
          stroke="#17191B"
          strokeWidth="1.5"
        />
        <circle cx={hub.x} cy={hub.y} r="8" fill="none" stroke="#17191B" strokeWidth="1.5" />
        <circle cx={hub.x} cy={hub.y} r="2.5" fill="#1E5A48" />

        {nodes.map((node) => {
          const isActive = node.id === active
          return (
            <g
              key={node.id}
              role="button"
              tabIndex={0}
              aria-label={`${node.label}: ${node.metric}`}
              onMouseEnter={() => setActive(node.id)}
              onFocus={() => setActive(node.id)}
              onClick={() => setActive(node.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  setActive(node.id)
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x={node.x}
                y={node.y}
                width={box.w}
                height={box.h}
                rx="4"
                fill="#FFFFFF"
                stroke={isActive ? '#1E5A48' : '#E8E5DE'}
                strokeWidth={isActive ? 1.5 : 1}
                className="transition-colors duration-150"
              />
              <text
                x={node.x + 14}
                y={node.y + 24}
                fontFamily="Inter Variable, sans-serif"
                fontSize="12"
                fill="#17191B"
              >
                {node.label}
              </text>
              <text
                x={node.x + 14}
                y={node.y + 40}
                fontFamily="Inter Variable, sans-serif"
                fontSize="10"
                fill="#222426"
                opacity="0.55"
              >
                {node.metric}
              </text>
              <rect x={node.x + 14} y={node.y + 50} width={box.w - 28} height="3" fill="#F0EEE9" />
              <motion.rect
                x={node.x + 14}
                y={node.y + 50}
                height="3"
                fill={isActive ? '#1E5A48' : '#222426'}
                initial={reduceMotion ? false : { width: 0 }}
                animate={{ width: ((box.w - 28) * node.value) / 100 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.2 }}
                opacity={isActive ? 1 : 0.35}
              />
            </g>
          )
        })}
      </svg>

      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-border px-3 py-2.5">
        <span className="text-xs text-foreground/60">{activeNode.label}</span>
        <span className="font-mono text-xs text-ink tabular-nums">{activeNode.detail}</span>
      </div>
    </div>
  )
}
