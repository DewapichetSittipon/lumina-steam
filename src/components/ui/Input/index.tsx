import type { InputHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  error?: string
}

export const Input = ({ label, error, className, id, ...props }: InputProps) => (
  <div className="flex flex-col gap-1">
    {label && (
      <label htmlFor={id} className="text-label-md font-medium text-surface-on-variant">
        {label}
      </label>
    )}
    <input
      id={id}
      className={cn(
        'h-11 rounded border border-outline-variant bg-surface-container-lowest px-4 text-body-md text-surface-on placeholder:text-surface-on-variant/60',
        'focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20',
        'transition-colors',
        error && 'border-error focus:border-error focus:ring-error/20',
        className,
      )}
      {...props}
    />
    {error && <p className="text-label-md text-error">{error}</p>}
  </div>
)
