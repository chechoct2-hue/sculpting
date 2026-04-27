'use client'

import * as React from 'react'
import { cn } from '@/lib/cn'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'gradient' | 'outline'
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'relative inline-flex items-center justify-center rounded-full font-dm font-semibold transition-all duration-300 px-6 py-3 overflow-hidden',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-light focus-visible:ring-offset-2 focus-visible:ring-offset-deep',
          'hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none select-none',
          {
            // Primary — solid purple with shimmer on hover
            'bg-purple text-white shadow-lg shadow-purple/30 hover:bg-purple-mid hover:shadow-purple/50 hover:shadow-xl':
              variant === 'primary',
            // Ghost — transparent with purple border
            'border border-purple/30 text-cream hover:text-white hover:border-purple-light hover:bg-purple/10 bg-transparent backdrop-blur-sm':
              variant === 'ghost',
            // Gradient — shimmer purple gradient
            'btn-shimmer text-white shadow-lg shadow-purple/30 hover:shadow-xl hover:shadow-purple/50':
              variant === 'gradient',
            // Outline — white border for light backgrounds
            'border border-white/30 text-deep hover:bg-white/10 hover:text-white bg-transparent':
              variant === 'outline',
          },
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
