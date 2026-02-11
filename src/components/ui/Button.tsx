import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={props.type ?? 'button'}
        disabled={disabled}
        className={cn(
          'inline-flex items-center justify-center font-medium rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
          variant === 'primary' &&
            'bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800 shadow-soft',
          variant === 'secondary' && 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200 active:bg-neutral-300',
          variant === 'outline' &&
            'border-2 border-neutral-300 bg-transparent text-neutral-800 hover:bg-neutral-50 active:bg-neutral-100',
          variant === 'ghost' && 'text-neutral-700 hover:bg-neutral-100 active:bg-neutral-200',
          size === 'sm' && 'h-9 px-4 text-sm',
          size === 'md' && 'h-11 px-5 text-sm',
          size === 'lg' && 'h-12 px-6 text-base',
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)
Button.displayName = 'Button'
