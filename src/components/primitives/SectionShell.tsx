import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Reveal } from './Reveal'

interface SectionShellProps {
  id: string
  index: string
  label: string
  children: ReactNode
  className?: string
}

export function SectionShell({ id, index, label, children, className }: SectionShellProps) {
  return (
    <section id={id} className={cn('scroll-mt-16 border-t border-hairline', className)}>
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="py-8 lg:col-span-2 lg:py-16 lg:pr-8">
            <div className="flex items-center gap-3 lg:sticky lg:top-24 lg:block">
              <span className="font-mono text-[0.68rem] uppercase tracking-micro text-muted">{index}</span>
              <span className="h-px w-6 bg-hairline lg:hidden" />
              <span className="font-mono text-[0.68rem] uppercase tracking-micro text-ink lg:mt-2 lg:block">
                {label}
              </span>
            </div>
          </div>
          <div className="min-w-0 border-hairline py-10 lg:col-span-10 lg:border-l lg:py-16 lg:pl-10 xl:pl-16">
            <Reveal>{children}</Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
