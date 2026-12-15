import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion"
import { useEffect, useState } from "react"

export function CursorGlow() {
  const reduceMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const x = useMotionValue(-400)
  const y = useMotionValue(-400)
  const sx = useSpring(x, { stiffness: 220, damping: 28, mass: 0.45 })
  const sy = useSpring(y, { stiffness: 220, damping: 28, mass: 0.45 })
  const background = useMotionTemplate`radial-gradient(260px circle at ${sx}px ${sy}px, rgba(0,0,0,0.055) 0%, rgba(0,0,0,0.022) 22%, rgba(0,0,0,0.008) 40%, transparent 68%)`

  useEffect(() => {
    if (reduceMotion) return
    const fine = window.matchMedia("(pointer: fine)")
    const update = () => setEnabled(fine.matches)
    update()
    fine.addEventListener("change", update)
    return () => fine.removeEventListener("change", update)
  }, [reduceMotion])

  useEffect(() => {
    if (!enabled || reduceMotion) return
    const onMove = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }
    const onLeave = () => {
      x.set(-400)
      y.set(-400)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerleave", onLeave)
    return () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerleave", onLeave)
    }
  }, [enabled, reduceMotion, x, y])

  if (!enabled || reduceMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
      style={{ background }}
    />
  )
}