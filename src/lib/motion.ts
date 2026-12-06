export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const FAST = 0.15
export const BASE = 0.2

export const enter = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: BASE, ease: EASE },
}

export const staggerDelay = (index: number, step = 0.04) => ({
  delay: index * step,
})
