import type { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'
import type { BadgeVariant } from '@/types'

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant
}

const variantClasses: Record<BadgeVariant, string> = {
  primary: 'bg-primary/10 text-primary',
  secondary: 'bg-secondary/10 text-secondary-container',
  tertiary: 'bg-tertiary/10 text-tertiary-container',
  outline: 'border border-outline text-surface-on-variant',
}

export const Badge = ({ variant = 'primary', className, children, ...props }: BadgeProps) => (
  <span
    className={cn(
      'inline-flex items-center rounded-full px-3 py-1 text-label-lg font-semibold tracking-widest uppercase',
      variantClasses[variant],
      className,
    )}
    {...props}
  >
    {children}
  </span>
)
