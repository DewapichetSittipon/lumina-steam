import type { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

type CardProps = HTMLAttributes<HTMLDivElement> & {
  hoverable?: boolean
}

export const Card = ({ hoverable = false, className, children, ...props }: CardProps) => (
  <div
    className={cn(
      'rounded-xl border border-white/5 bg-surface-container-lowest p-10 shadow-card',
      hoverable &&
        'cursor-default hover:-translate-y-1.5 hover:border-primary/20 hover:shadow-card-hover transition-all duration-300',
      className,
    )}
    {...props}
  >
    {children}
  </div>
)
