import { ArrowUpRight } from 'lucide-react'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

type Variant = 'solid' | 'outline' | 'ghost'

const base =
  'inline-flex items-center justify-center gap-2 border px-4 py-3 font-mono text-[0.65rem] uppercase leading-none tracking-micro transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-40'

const variants: Record<Variant, string> = {
  solid: 'border-ink bg-ink text-obsidian hover:bg-obsidian hover:text-ink',
  outline: 'border-hairline bg-transparent text-ink hover:border-ink',
  ghost: 'border-transparent bg-transparent text-muted hover:text-ink',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  children: ReactNode
}

export function Button({ variant = 'solid', className, children, ...props }: ButtonProps) {
  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      {children}
    </button>
  )
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
  external?: boolean
  children: ReactNode
}

export function LinkButton({ variant = 'solid', external, className, children, ...props }: LinkButtonProps) {
  return (
    <a
      {...props}
      className={cn(base, variants[variant], className)}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
    >
      {children}
      {external ? <ArrowUpRight size={12} strokeWidth={1.25} aria-hidden="true" /> : null}
    </a>
  )
}
