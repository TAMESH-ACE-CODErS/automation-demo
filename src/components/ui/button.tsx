import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border text-[0.8rem] font-medium leading-none shadow-[0_1px_2px_rgba(25,27,29,0.08)] transition-[color,background-color,border-color,box-shadow,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-px active:scale-[0.985] active:shadow-none disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default:
          'border-primary-border bg-primary text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_1px_2px_rgba(25,27,29,0.16)] hover:bg-primary-hover hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_2px_6px_rgba(25,27,29,0.16)]',
        secondary: 'border-input bg-muted text-foreground hover:bg-secondary-hover',
        outline:
          'border-input bg-background text-foreground hover:border-accent hover:bg-muted',
        accent:
          'border-accent bg-accent text-accent-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_1px_2px_rgba(30,90,72,0.2)] hover:bg-accent/90 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_2px_6px_rgba(30,90,72,0.24)]',
        destructive:
          'border-destructive bg-destructive text-destructive-foreground hover:bg-destructive/90',
        ghost: 'border-transparent bg-transparent text-foreground shadow-none hover:bg-muted hover:text-accent',
        link: 'border-transparent bg-transparent text-primary shadow-none underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-9 px-4 py-2',
        sm: 'h-8 px-3',
        lg: 'h-10 px-5',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const reduceMotion = useReducedMotion()
  const classes = cn(buttonVariants({ variant, size }), className)

  if (asChild) {
    return <Slot className={classes} {...props} />
  }

  return (
    <motion.button
      whileTap={reduceMotion ? undefined : { scale: 0.985 }}
      className={classes}
      {...(props as HTMLMotionProps<'button'>)}
    />
  )
}

export { buttonVariants }
