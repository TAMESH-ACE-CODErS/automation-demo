import type { ReactNode } from 'react'
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SpotlightProps {
  children: ReactNode
  className?: string
}

export function Spotlight({ children, className }: SpotlightProps) {
  const x = useMotionValue(-400)
  const y = useMotionValue(-400)
  const background = useMotionTemplate`radial-gradient(480px circle at ${x}px ${y}px, rgba(138,106,47,0.10), transparent 65%)`

  return (
    <div
      className={cn('relative', className)}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        x.set(event.clientX - rect.left)
        y.set(event.clientY - rect.top)
      }}
      onMouseLeave={() => {
        x.set(-400)
        y.set(-400)
      }}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}
