import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border font-mono text-[0.62rem] uppercase leading-none tracking-micro transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'border-primary-border bg-primary text-primary-foreground hover:bg-primary-hover',
        secondary:
          'border-input bg-secondary text-secondary-foreground hover:border-accent hover:bg-muted',
        outline:
          'border-input bg-transparent text-foreground hover:border-accent hover:bg-muted',
        ghost: 'border-transparent bg-transparent text-foreground hover:bg-muted',
        link: 'border-transparent bg-transparent text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-9 px-4 py-2',
        sm: 'h-8 px-3 text-[0.56rem]',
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
