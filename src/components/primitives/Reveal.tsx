import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { BASE, EASE } from '@/lib/motion'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: BASE, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}
