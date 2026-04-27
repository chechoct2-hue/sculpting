'use client'

import React, { useRef } from 'react'
import { motion, useInView } from 'motion/react'

interface SplitTextProps {
  text: string
  className?: string
  wordClassName?: string
  style?: React.CSSProperties
  /** Stagger delay between words in seconds */
  stagger?: number
  /** Initial delay before first word appears */
  delay?: number
  /** Animation: slide-up (default), blur-in, scale-up */
  variant?: 'slide-up' | 'blur-in' | 'scale-up'
}

const wordVariants = {
  'slide-up': {
    hidden: { opacity: 0, y: '1em', rotateX: -30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.65,
        delay: i * 0.08,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  },
  'blur-in': {
    hidden: { opacity: 0, filter: 'blur(12px)', y: 16 },
    visible: (i: number) => ({
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      transition: {
        duration: 0.7,
        delay: i * 0.07,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  },
  'scale-up': {
    hidden: { opacity: 0, scale: 0.6, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: i * 0.09,
        ease: [0.34, 1.56, 0.64, 1], // spring overshoot
      },
    }),
  },
}

export function SplitText({
  text,
  className = '',
  wordClassName = '',
  style,
  stagger = 0.08,
  delay = 0,
  variant = 'slide-up',
}: SplitTextProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' })
  const words = text.split(' ')

  return (
    <span
      ref={ref}
      className={`inline-flex flex-wrap gap-x-[0.3em] gap-y-[0.15em] ${className}`}
      style={{ perspective: '800px', ...style }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span key={i} className="overflow-hidden inline-block leading-none">
          <motion.span
            className={`inline-block ${wordClassName}`}
            custom={i}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={wordVariants[variant]}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
