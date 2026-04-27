'use client'

import { motion, useScroll, useSpring } from 'motion/react'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[9997] pointer-events-none"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #6B21A8 0%, #A855F7 50%, #C084FC 100%)',
        boxShadow: '0 0 8px rgba(168, 85, 247, 0.6)',
      }}
    />
  )
}
