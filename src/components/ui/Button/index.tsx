import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'
import type { ButtonVariant, ButtonSize } from '@/types'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-primary-on shadow-primary-glow hover:bg-primary/80 hover:-translate-y-0.5 hover:shadow-[0_0_32px_0_rgba(139,92,246,0.7)] transition-all duration-200',
  secondary:
    'bg-secondary text-secondary-on shadow-secondary-glow hover:bg-secondary/80 hover:-translate-y-0.5 hover:shadow-[0_0_32px_0_rgba(245,158,11,0.6)] transition-all duration-200',
  outline:
    'border border-surface-on/20 text-surface-on bg-transparent hover:border-primary hover:text-primary hover:shadow-primary-glow transition-all duration-200',
  ghost: 'text-surface-on hover:bg-surface-container transition-colors duration-200',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-label-lg',
  md: 'h-11 px-6 text-label-lg',
  lg: 'h-14 px-8 text-body-md font-semibold',
}

export const Button = ({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) => (
  <button
    className={cn(
      'inline-flex items-center justify-center gap-2 rounded font-body font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0',
      variantClasses[variant],
      sizeClasses[size],
      className,
    )}
    {...props}
  >
    {children}
  </button>
)
