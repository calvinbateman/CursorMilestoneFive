import { Link } from 'react-router-dom'
import { Coins } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  showTagline?: boolean
  className?: string
  linkTo?: string
}

export function Logo({ size = 'md', showTagline = false, className, linkTo }: LogoProps) {
  const content = (
    <>
      <span className="inline-flex items-center gap-1.5">
        <span className={cn(
          'font-bold text-primary-600',
          size === 'sm' && 'text-xl',
          size === 'md' && 'text-2xl',
          size === 'lg' && 'text-3xl'
        )}>
          2Cents
        </span>
        <Coins className={cn(
          'text-primary-500',
          size === 'sm' && 'w-5 h-5',
          size === 'md' && 'w-6 h-6',
          size === 'lg' && 'w-8 h-8'
        )} aria-hidden />
      </span>
      {showTagline && (
        <span className="block text-neutral-600 text-sm mt-0.5 font-normal">
          AI Financial Advice
        </span>
      )}
    </>
  )

  const wrapperClass = cn('inline-flex flex-col', className)

  if (linkTo) {
    return (
      <Link to={linkTo} className={wrapperClass} aria-label="2Cents home">
        {content}
      </Link>
    )
  }
  return <div className={wrapperClass}>{content}</div>
}
