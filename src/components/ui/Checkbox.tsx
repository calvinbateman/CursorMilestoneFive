import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
  description?: string
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, description, id, ...props }, ref) => {
    const inputId = id ?? `check-${label.toLowerCase().replace(/\s+/g, '-')}`
    return (
      <label
        htmlFor={inputId}
        className={cn(
          'flex items-start gap-3 cursor-pointer group rounded-xl p-3 border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50/50 transition-colors',
          className
        )}
      >
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          className="mt-1 w-4 h-4 rounded border-neutral-300 text-primary-600 focus:ring-primary-500 cursor-pointer"
          {...props}
        />
        <div>
          <span className="text-sm font-medium text-neutral-900 group-hover:text-neutral-800">
            {label}
          </span>
          {description && (
            <p className="text-sm text-neutral-500 mt-0.5">{description}</p>
          )}
        </div>
      </label>
    )
  }
)
Checkbox.displayName = 'Checkbox'
