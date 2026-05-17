import Link from 'next/link'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  asLink?: boolean
}

export function Logo({ className, size = 'md', asLink = true }: LogoProps) {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-3xl',
  }

  const content = (
    <div className={cn('flex items-center gap-1', className)}>
      <span className={cn(
        'font-bold tracking-tight',
        sizeClasses[size]
      )}>
        <span className="text-primary">Čo?</span>
        <span className="text-foreground mx-0.5">Kde?</span>
        <span className="text-primary">Kam?</span>
      </span>
    </div>
  )

  if (asLink) {
    return (
      <Link href="/" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">
        {content}
      </Link>
    )
  }

  return content
}
