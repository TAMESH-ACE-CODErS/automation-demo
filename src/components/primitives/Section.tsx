import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Reveal } from './Reveal'

interface SectionProps {
  id: string
  children: ReactNode
  className?: string
}

export function Section({ id, children, className }: SectionProps) {
  return (
    <section id={id} className={cn('scroll-mt-16 border-t border-border', className)}>
      <div className="mx-auto max-w-[1280px] px-5 py-12 md:px-8 md:py-16">
        <Reveal>{children}</Reveal>
      </div>
    </section>
  )
}
