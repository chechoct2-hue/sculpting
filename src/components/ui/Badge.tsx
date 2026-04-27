import * as React from 'react'
import { cn } from '@/lib/cn'

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  variant?: 'default' | 'purple' | 'glass' | 'shimmer'
}

export function Badge({ className, children, variant = 'default', ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors focus:outline-none',
        {
          'border border-purple/30 bg-purple/15 text-purple-glow': variant === 'default',
          'border border-purple bg-purple/20 text-purple-light': variant === 'purple',
          'glass-card text-cream': variant === 'glass',
          'btn-shimmer text-white border-0': variant === 'shimmer',
        },
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
