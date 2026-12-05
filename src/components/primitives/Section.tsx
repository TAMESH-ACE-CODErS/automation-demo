import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Micro } from './Micro'
import { Reveal } from './Reveal'

interface SectionProps {
  id: string
  index: string
  label: string
  children: ReactNode
  className?: string
}

export function Section({ id, index, label, children, className }: SectionProps) {
  return (
    <section id={id} className={cn('scroll-mt-16 border-t border-rule', className)}>
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="py-6 lg:col-span-2 lg:py-16">
            <div className="lg:sticky lg:top-24">
              <Micro className="text-graphite/60">
                {index} / {label}
              </Micro>
            </div>
          </div>
          <div className="min-w-0 py-10 lg:col-span-10 lg:border-l lg:border-rule lg:py-16 lg:pl-10 xl:pl-14">
            <Reveal>{children}</Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
