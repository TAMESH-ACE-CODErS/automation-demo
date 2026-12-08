import { motion, useReducedMotion } from 'framer-motion'

export function BrandMark({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion()

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3.25" y="3.25" width="17.5" height="17.5" stroke="currentColor" strokeWidth="1.5" />
      <g className="origin-center transition-transform duration-300 ease-out [transform-box:fill-box] group-hover:rotate-90">
        <circle cx="12" cy="12" r="6" className="text-accent" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16.5 7.5L12 12" className="text-accent" stroke="currentColor" strokeWidth="1.5" />
      </g>
      <motion.circle
        cx="12"
        cy="12"
        r="7"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.75"
        className="text-accent"
        animate={reduceMotion ? undefined : { opacity: [0, 0.55, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.circle
        cx="12"
        cy="12"
        r="2"
        fill="currentColor"
        animate={reduceMotion ? undefined : { opacity: [1, 0.35, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  )
}
