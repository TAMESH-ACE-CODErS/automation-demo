import { useEffect, useState } from 'react'
import { animate, useReducedMotion } from 'framer-motion'

interface CountUpProps {
  to: number
  format: (value: number) => string
  duration?: number
}

export function CountUp({ to, format, duration = 0.9 }: CountUpProps) {
  const reduceMotion = useReducedMotion()
  const [value, setValue] = useState(reduceMotion ? to : 0)

  useEffect(() => {
    if (reduceMotion) {
      setValue(to)
      return
    }

    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: setValue,
    })

    return () => controls.stop()
  }, [to, duration, reduceMotion])

  return <span className="font-mono text-foreground tabular-nums">{format(value)}</span>
}
