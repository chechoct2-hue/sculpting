'use client'

import React, { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

export function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16) // Center the cursor horizontally (width 32px)
      cursorY.set(e.clientY - 16) // Center vertically
    }

    const mouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      // Enlarge cursor on interactive elements
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        window.getComputedStyle(target).cursor === 'pointer'
      ) {
        setIsHovered(true)
      } else {
        setIsHovered(false)
      }
    }

    const onMouseEnter = () => setIsVisible(true)
    const onMouseLeave = () => setIsVisible(false)

    window.addEventListener('mousemove', moveCursor)
    window.addEventListener('mouseover', mouseOver)
    document.addEventListener('mouseenter', onMouseEnter)
    document.addEventListener('mouseleave', onMouseLeave)

    // Initial check
    setIsVisible(true)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mouseover', mouseOver)
      document.removeEventListener('mouseenter', onMouseEnter)
      document.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [cursorX, cursorY])

  // Don't render cursor on mobile devices
  if (typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches) {
    return null
  }

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none w-8 h-8 flex items-center justify-center mix-blend-difference"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        opacity: isVisible ? 1 : 0,
      }}
    >
      <motion.div
        className="w-full h-full bg-white rounded-full bg-gradient-to-tr from-coral to-violet shadow-[0_0_15px_rgba(255,255,255,0.5)]"
        animate={{
          scale: isHovered ? 1.8 : 1,
          opacity: isHovered ? 0.6 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      />
      {/* Small dot inside for precision */}
      <motion.div 
        className="absolute w-1 h-1 bg-white rounded-full"
        animate={{
          opacity: isHovered ? 0 : 1,
        }}
      />
    </motion.div>
  )
}
