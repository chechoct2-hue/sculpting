'use client'

import React, { useRef, useEffect, useState } from 'react'
import { cn } from '@/lib/cn'

interface SmoothSectionProps {
  children: React.ReactNode
  className?: string
  id?: string
  fadeTop?: boolean
  fadeBottom?: boolean
  /** @deprecated bgClass is no longer used — background is handled globally by PageBackground */
  bgClass?: string
  revealOnScroll?: boolean
}

export function SmoothSection({
  children,
  className = '',
  id,
  fadeTop = false,
  fadeBottom = false,
  revealOnScroll = false,
}: SmoothSectionProps) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(!revealOnScroll)

  useEffect(() => {
    if (!revealOnScroll) return
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.08 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [revealOnScroll])

  // Fade mask on top/bottom edges for seamless blending
  let maskImage = 'none'
  if (fadeTop && fadeBottom) {
    maskImage = 'linear-gradient(to bottom, transparent 0%, black 120px, black calc(100% - 120px), transparent 100%)'
  } else if (fadeTop) {
    maskImage = 'linear-gradient(to bottom, transparent 0%, black 120px)'
  } else if (fadeBottom) {
    maskImage = 'linear-gradient(to bottom, black calc(100% - 120px), transparent 100%)'
  }

  return (
    <section
      ref={ref}
      id={id}
      className={cn(
        'relative w-full bg-transparent',
        revealOnScroll && 'transition-all duration-700 ease-out',
        revealOnScroll && !visible && 'opacity-0 translate-y-8',
        revealOnScroll && visible && 'opacity-100 translate-y-0',
        className
      )}
      style={maskImage !== 'none' ? { maskImage, WebkitMaskImage: maskImage } : undefined}
    >
      {children}
    </section>
  )
}
