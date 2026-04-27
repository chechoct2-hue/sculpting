'use client'

import * as React from 'react'
import { cn } from '@/lib/cn'

interface GradientTextProps {
  children: React.ReactNode
  className?: string
  italic?: boolean
  variant?: 'purple' | 'white-purple' | 'purple-white'
}

export function GradientText({ children, className, italic, variant = 'purple' }: GradientTextProps) {
  const gradients = {
    'purple': 'bg-gradient-to-r from-purple-light via-purple-glow to-purple-light',
    'white-purple': 'bg-gradient-to-r from-white via-purple-pale to-purple-light',
    'purple-white': 'bg-gradient-to-r from-purple-light via-purple-pale to-white',
  }

  return (
    <span
      className={cn(
        'bg-clip-text text-transparent bg-[length:200%_auto] animate-[shimmer_3s_linear_infinite]',
        gradients[variant],
        italic && 'italic',
        className
      )}
    >
      {children}
    </span>
  )
}
