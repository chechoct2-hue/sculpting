'use client'

import * as React from 'react'
import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from 'motion/react'
import Image from 'next/image'
import { BRAND, SOCIAL } from '@/lib/constants'
import { Button } from '@/components/ui/Button'

const HERO_STATS = [
  { value: '0.05mm', label: 'Precisión' },
  { value: '+500',   label: 'Figuras Creadas' },
  { value: '100%',   label: 'Hecho en Colombia' },
]

const CAROUSEL_IMAGES = [
  '/images/bambu_hero_bg.png',
  '/images/bambu-p1s-hero.png',
  '/images/bambu-p1s-printing.png'
]

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [currentIdx, setCurrentIdx] = useState(0)

  // Carousel timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % CAROUSEL_IMAGES.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  // ── Scroll progress tied to the outer wrapper ──────────────
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'], // adjusted offset for standard section
  })

  // ── Mouse parallax (text layer only, subtle) ─────────────────────
  const mouseX   = useMotionValue(0)
  const mouseY   = useMotionValue(0)
  const springX  = useSpring(mouseX, { stiffness: 40, damping: 20 })
  const springY  = useSpring(mouseY, { stiffness: 40, damping: 20 })
  const textDX   = useTransform(springX, [-0.5, 0.5], [-10, 10])
  const textDY   = useTransform(springY, [-0.5, 0.5], [-6,  6])

  // ── Scroll-driven UI transforms ───────────────────────────────────
  // Text fades out in the second half of the scroll
  const textOpacity = useTransform(scrollYProgress, [0, 0.35, 0.7], [1, 1, 0])
  const textY       = useTransform(scrollYProgress, [0.4, 0.85], [0, -60])

  // Warm glow intensifies as door opens
  const glowOpacity = useTransform(scrollYProgress, [0.15, 0.6], [0, 1])

  // Vignette darkens at the edges as we zoom in
  const vignOpacity = useTransform(scrollYProgress, [0, 1], [0.45, 0.85])

  // Scroll hint disappears early
  const hintOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0])

  // ── Image Zoom ──────────────────────────────────────────────────
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.03])

  // Mouse parallax listener
  useEffect(() => {
    const h = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth  - 0.5)
      mouseY.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('mousemove', h, { passive: true })
    return () => window.removeEventListener('mousemove', h)
  }, [mouseX, mouseY])

  return (
    <div ref={containerRef} className="relative min-h-[100svh] w-full flex items-center justify-center overflow-hidden bg-black">

      {/* ══ BACKGROUND CAROUSEL ══════════════════════════════════ */}
      <motion.div 
        className="absolute inset-0 w-full h-full"
        style={{ scale: bgScale }}
      >
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={CAROUSEL_IMAGES[currentIdx]}
              alt="Bambu Lab P1S Hero"
              fill
              priority
              quality={100}
              unoptimized
              className="object-contain object-center opacity-45 mix-blend-screen"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* ── Side Fades to Black (removes any hard edges) ──────────── */}
      <div className="absolute inset-y-0 left-0 w-1/2 md:w-1/3 pointer-events-none z-0" style={{ background: 'linear-gradient(to right, #000000 10%, rgba(0,0,0,0.85) 50%, transparent)' }} />
      <div className="absolute inset-y-0 right-0 w-1/2 md:w-1/3 pointer-events-none z-0" style={{ background: 'linear-gradient(to left, #000000 10%, rgba(0,0,0,0.85) 50%, transparent)' }} />
      <div className="absolute inset-x-0 bottom-0 h-1/3 pointer-events-none z-0" style={{ background: 'linear-gradient(to top, #000000 10%, transparent)' }} />


        {/* ── Dark base overlay ──────────── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.7) 100%)' }}
        />

        {/* ── Edge vignette (dynamic) ────────────────────────────── */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: vignOpacity,
            background: 'radial-gradient(ellipse 90% 90% at 50% 50%, transparent 40%, rgba(0,0,0,0.85) 85%, rgba(0,0,0,1) 100%)',
          }}
        />

        {/* ── Neutral grid (matches monochrome) ─────────── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse 90% 90% at 50% 50%, black 20%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 90% 90% at 50% 50%, black 20%, transparent 100%)',
            opacity: 0.8,
          }}
        />

        {/* ══ TEXT OVERLAY ══════════════════════════════════════ */}
        <motion.div
          style={{ opacity: textOpacity, y: textY, x: textDX }}
          className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
        >
          <motion.div
            style={{ y: textDY }}
            className="flex flex-col items-center"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mb-7"
            >
              <div
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <span className="w-2 h-2 rounded-full bg-white animate-pulse flex-shrink-0" />
                <span className="font-dm text-xs font-semibold tracking-widest text-zinc-300 uppercase">
                  Powered by Bambu Lab P1S
                </span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-grotesk font-black leading-[0.85] tracking-tight mb-8"
              style={{ fontSize: 'clamp(64px, 11vw, 160px)' }}
            >
              <span className="block text-white">Sculpting</span>
              <span
                className="block bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(135deg, #FFFFFF 0%, #D4D4D8 45%, #71717A 100%)' }}
              >
                Dreams
              </span>
              <span
                className="block text-zinc-400 font-light tracking-[0.35em] mt-3"
                style={{ fontSize: 'clamp(24px, 4vw, 56px)' }}
              >
                3D
              </span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="font-dm text-zinc-300 text-lg md:text-xl leading-relaxed max-w-2xl mb-12"
            >
              {BRAND.tagline}. Calidad de exhibición con tecnología FDM avanzada —<br className="hidden md:block" />
              capturando cada detalle en tres dimensiones.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.33, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row gap-4 mb-14"
            >
              <a href="#colecciones">
                <Button className="px-10 py-5 text-lg font-bold bg-white text-black hover:bg-zinc-200 transition-colors shadow-[0_0_30px_rgba(255,255,255,0.2)] rounded-full">
                  Ver Colecciones
                </Button>
              </a>
              <a href={SOCIAL.whatsapp} target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" className="px-10 py-5 text-lg border border-white/20 hover:bg-white/10 text-white rounded-full transition-colors">
                  Cotizar Figura
                </Button>
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
              className="flex gap-10 sm:gap-16"
            >
              {HERO_STATS.map((stat, i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <span className="font-grotesk font-black text-white text-3xl md:text-4xl leading-none">
                    {stat.value}
                  </span>
                  <span className="font-dm text-xs text-zinc-400 uppercase tracking-widest font-medium">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

      {/* ── Scroll indicator ────────────────────────────────────── */}
      <motion.div
        style={{ opacity: hintOpacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 pointer-events-none"
      >
        <span className="font-dm text-[10px] text-cream/25 tracking-[3px] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-purple-light/60 to-transparent"
        />
      </motion.div>

    </div>
  )
}
