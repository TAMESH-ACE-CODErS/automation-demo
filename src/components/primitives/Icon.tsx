import type { LucideIcon } from 'lucide-react'

interface IconProps {
  icon: LucideIcon
  size?: number
  className?: string
}

export function Icon({ icon: Glyph, size = 14, className }: IconProps) {
  return <Glyph size={size} strokeWidth={1.25} className={className} aria-hidden="true" />
}
