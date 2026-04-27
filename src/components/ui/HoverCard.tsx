'use client'

import React, { useRef, useCallback, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { cn } from '@/lib/cn'

interface HoverCardProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  glowColor?: string
  glowSize?: number
  tilt?: boolean
  tiltStrength?: number
}

/**
 * HoverCard — liquid glow + 3D perspective tilt.
 * Used on feature items and any premium cards.
 */
export function HoverCard({
  children,
  className,
  style,
  glowColor = 'rgba(168, 85, 247, 0.18)',
  glowSize = 320,
  tilt = true,
  tiltStrength = 12,
}: HoverCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  // Liquid glow position
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 200, damping: 24 })
  const springY = useSpring(mouseY, { stiffness: 200, damping: 24 })
  const glowOpacity = useMotionValue(0)
  const springOpacity = useSpring(glowOpacity, { stiffness: 180, damping: 20 })

  // 3D tilt
  const rotX = useMotionValue(0)
  const rotY = useMotionValue(0)
  const springRotX = useSpring(rotX, { stiffness: 300, damping: 30 })
  const springRotY = useSpring(rotY, { stiffness: 300, damping: 30 })

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = cardRef.current?.getBoundingClientRect()
      if (!rect) return

      const relX = e.clientX - rect.left
      const relY = e.clientY - rect.top

      // Glow follows cursor
      mouseX.set(relX)
      mouseY.set(relY)

      // Tilt: center is 0, edges are ±tiltStrength
      if (tilt) {
        const tiltX = ((relY / rect.height) - 0.5) * -tiltStrength
        const tiltY = ((relX / rect.width) - 0.5) * tiltStrength
        rotX.set(tiltX)
        rotY.set(tiltY)
      }
    },
    [mouseX, mouseY, rotX, rotY, tilt, tiltStrength]
  )

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => { setIsHovered(true); glowOpacity.set(1) }}
      onMouseLeave={() => { setIsHovered(false); glowOpacity.set(0); rotX.set(0); rotY.set(0) }}
      style={{
        rotateX: tilt ? springRotX : 0,
        rotateY: tilt ? springRotY : 0,
        transformStyle: 'preserve-3d',
        perspective: '800px',
        ...style,
      }}
      className={cn('relative overflow-hidden will-change-transform', className)}
    >
      {/* Liquid glow */}
      <motion.div
        className="absolute pointer-events-none z-0 rounded-full"
        style={{
          width: glowSize,
          height: glowSize,
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: springOpacity,
          background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
        }}
      />

      {/* Shimmer border on hover */}
      <motion.div
        className="absolute inset-0 rounded-[inherit] pointer-events-none z-0"
        animate={{
          opacity: isHovered ? 1 : 0,
          boxShadow: isHovered
            ? `inset 0 1px 0 rgba(255,255,255,0.08), 0 0 0 1px rgba(168,85,247,0.2)`
            : `inset 0 1px 0 rgba(255,255,255,0), 0 0 0 1px rgba(168,85,247,0)`,
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Content — slightly elevated in 3D space */}
      <div className="relative z-10" style={{ transform: 'translateZ(8px)' }}>
        {children}
      </div>
    </motion.div>
  )
}
