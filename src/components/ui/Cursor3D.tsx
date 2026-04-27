'use client'

import React, { useEffect, useState } from 'react'
import { motion, useMotionValue } from 'motion/react'

/**
 * Cursor3D — minimalista, zero-lag, 3D isometric SVG cursor.
 * Tracks mouse at 1:1 without spring damping (no delay).
 * Desktop only.
 */
export function Cursor3D() {
  const [isHovered, setIsHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  useEffect(() => {
    // Skip on mobile/touch devices
    if (window.matchMedia('(hover: none)').matches) {
      setIsMobile(true)
      return
    }

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 12)   // 12 = half of 24px cursor width
      cursorY.set(e.clientY - 4)    // 4 = slight offset for arrow tip
    }

    const checkHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const isInteractive =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        !!target.closest('a') ||
        !!target.closest('button') ||
        window.getComputedStyle(target).cursor === 'pointer'
      setIsHovered(isInteractive)
    }

    window.addEventListener('mousemove', moveCursor, { passive: true })
    window.addEventListener('mouseover', checkHover, { passive: true })
    document.addEventListener('mouseenter', () => setIsVisible(true))
    document.addEventListener('mouseleave', () => setIsVisible(false))
    setIsVisible(true)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mouseover', checkHover)
    }
  }, [cursorX, cursorY])

  if (isMobile) return null

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none"
      style={{ x: cursorX, y: cursorY, opacity: isVisible ? 1 : 0 }}
    >
      <motion.svg
        width="24"
        height="28"
        viewBox="0 0 24 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={{ scale: isHovered ? 1.15 : 1 }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
        style={{
          filter: isHovered
            ? 'drop-shadow(0 0 6px rgba(168,85,247,0.7)) drop-shadow(0 2px 4px rgba(107,33,168,0.5))'
            : 'drop-shadow(1px 2px 4px rgba(107,33,168,0.4)) drop-shadow(0 1px 2px rgba(0,0,0,0.6))',
        }}
      >
        {/*
          3D Isometric cursor — 3 planes:
          · Front face  (lightest — white)
          · Left shadow (mid — purple-light)
          · Bottom depth (darkest — purple)
        */}
        {/* Main arrow body — front face */}
        <path
          d="M2 2L2 20L7.5 14.5L11.5 22.5L14.5 21L10.5 13L18 13L2 2Z"
          fill="white"
          fillOpacity="0.96"
        />
        {/* Left depth plane */}
        <path
          d="M2 2L2 20L4.5 17.5L4.5 5.5L2 2Z"
          fill="#A855F7"
          fillOpacity="0.6"
        />
        {/* Bottom depth plane */}
        <path
          d="M2 20L7.5 14.5L6 13L2 17L2 20Z"
          fill="#6B21A8"
          fillOpacity="0.7"
        />
        {/* Tip highlight */}
        <circle cx="2" cy="2" r="1" fill="white" fillOpacity="0.9" />
      </motion.svg>
    </motion.div>
  )
}
