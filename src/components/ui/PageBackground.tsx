'use client'

import React from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

export function PageBackground() {
  const { scrollYProgress } = useScroll()

  // Subtle parallax on blobs
  const blob1Y = useTransform(scrollYProgress, [0, 1], [0, -120])
  const blob2Y = useTransform(scrollYProgress, [0, 1], [0, 80])
  const blob3Y = useTransform(scrollYProgress, [0, 1], [0, -60])

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* ── Main gradient background ───────────────────── */}
      <div className="absolute inset-0 page-bg" />

      {/* ── Noise texture ─────────────────────────────── */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '256px 256px',
        }}
      />

      {/* ── Animated blobs ────────────────────────────── */}
      {/* Top-center lavender orb (hero area) */}
      <motion.div
        className="absolute top-[-5%] left-1/2 -translate-x-1/2 w-[70vw] h-[50vh] rounded-full"
        animate={{ scale: [1, 1.08, 1], opacity: [0.18, 0.24, 0.18] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          y: blob1Y,
          background: 'radial-gradient(ellipse at center, #7C3AED 0%, #6B21A8 40%, transparent 75%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Mid-left purple orb */}
      <motion.div
        className="absolute top-[35%] left-[-8%] w-[45vw] h-[45vw] rounded-full"
        animate={{ x: [0, 30, 0], scale: [1, 1.05, 1], opacity: [0.12, 0.18, 0.12] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        style={{
          y: blob2Y,
          background: 'radial-gradient(ellipse at center, #A855F7 0%, #6B21A8 50%, transparent 80%)',
          filter: 'blur(100px)',
        }}
      />

      {/* Bottom-right deep purple orb */}
      <motion.div
        className="absolute bottom-[10%] right-[-5%] w-[40vw] h-[40vw] rounded-full"
        animate={{ x: [0, -20, 0], scale: [1, 1.1, 1], opacity: [0.1, 0.16, 0.1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
        style={{
          y: blob3Y,
          background: 'radial-gradient(ellipse at center, #C084FC 0%, #7C3AED 40%, transparent 75%)',
          filter: 'blur(90px)',
        }}
      />

      {/* ── Faint grid lines (tech feel) ──────────────── */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(168,85,247,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(168,85,247,0.5) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 80%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 80%, transparent 100%)',
        }}
      />
    </div>
  )
}
