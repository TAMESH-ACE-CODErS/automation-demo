import { useEffect, useRef, useState } from 'react'
import { animate, useReducedMotion } from 'framer-motion'

export function useAnimatedNumber(value: number, duration = 0.45): number {
  const reduceMotion = useReducedMotion()
  const [display, setDisplay] = useState(value)
  const current = useRef(value)

  useEffect(() => {
    if (reduceMotion) {
      current.current = value
      setDisplay(value)
      return
    }

    const controls = animate(current.current, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        current.current = latest
        setDisplay(latest)
      },
    })

    return () => controls.stop()
  }, [value, duration, reduceMotion])

  return display
}
