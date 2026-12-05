import type { ElementType, ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface MicroProps {
  children: ReactNode
  className?: string
  as?: ElementType
}

export function Micro({ children, className, as: Tag = 'span' }: MicroProps) {
  return (
    <Tag className={cn('font-mono text-[0.66rem] uppercase leading-relaxed tracking-micro', className)}>
      {children}
    </Tag>
  )
}
