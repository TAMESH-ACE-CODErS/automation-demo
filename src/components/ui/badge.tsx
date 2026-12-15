import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-[3px] border px-2 py-1 font-mono text-[0.52rem] uppercase leading-none tracking-micro',
  {
    variants: {
      variant: {
        default: 'border-primary bg-primary text-primary-foreground',
        neutral: 'border-border bg-background text-foreground',
        outline: 'border-input bg-background text-foreground',
        accent: 'border-primary/40 bg-primary/5 text-primary',
        overdue: 'border-foreground/30 bg-background text-foreground',
        muted: 'border-transparent bg-muted text-foreground/70',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { badgeVariants }
