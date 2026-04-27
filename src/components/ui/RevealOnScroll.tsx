'use client'

import React, { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { cn } from '@/lib/cn'

interface RevealOnScrollProps {
  children: React.ReactNode
  className?: string
  delay?: number
  variant?: 'slide-up' | 'slide-left' | 'slide-right' | 'fade-scale' | 'fade'
}

const variants = {
  'slide-up': {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  'slide-left': {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0 },
  },
  'slide-right': {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0 },
  },
  'fade-scale': {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1 },
  },
  'fade': {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
}

export function RevealOnScroll({
  children,
  className,
  delay = 0,
  variant = 'slide-up',
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' })

  return (
    <motion.div
      ref={ref}
      className={cn('will-change-transform', className)}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants[variant]}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
        opacity: { duration: 0.6 },
      }}
    >
      {children}
    </motion.div>
  )
}
