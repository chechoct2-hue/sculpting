'use client'

import * as React from 'react'
import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'motion/react'
import Link from 'next/link'
import Image from 'next/image'
import { SmoothSection } from '@/components/ui/SmoothSection'
import { SplitText } from '@/components/ui/SplitText'
import { RevealOnScroll } from '@/components/ui/RevealOnScroll'
import { RotatingModelViewer } from '@/components/ui/RotatingModelViewer'

// Recuperamos las colecciones originales
const COLLECTIONS = [
  {
    id: 'memories',
    title: 'Memories',
    subtitle: 'De una foto, a la eternidad.',
    description: 'Inmortaliza a tu familia, novia, mascota o ese viaje especial. Esculpimos cada sonrisa y rasgo que los hace únicos.',
    tags: ['Parejas', 'Mascotas', 'Familias'],
    image: '/images/sculpture-after.png',
    accent: '#09090B',
    glow: 'rgba(0,0,0,0.1)',
    gradient: 'linear-gradient(135deg, #FAFAFA 0%, #F4F4F5 100%)',
    number: '01',
    ctaLabel: 'Ver Catálogo',
    href: '/catalogo',
  },
  {
    id: 'sacred',
    title: 'Arte Sagrado',
    subtitle: 'Fe y devoción materializadas.',
    description: 'Diseñamos figuras religiosas exclusivas para cada hogar o altar. Detalles asombrosos y acabados de lujo.',
    tags: ['Vírgenes', 'Ángeles', 'Santos'],
    image: '/images/duende-limpio.png',
    accent: '#27272A',
    glow: 'rgba(39,39,42,0.1)',
    gradient: 'linear-gradient(135deg, #F4F4F5 0%, #E4E4E7 100%)',
    number: '02',
    ctaLabel: 'Ver Catálogo',
    href: '/catalogo',
  },
  {
    id: 'themes',
    title: 'Temáticas',
    subtitle: 'Universos fantásticos.',
    description: 'Figuras de anime, superhéroes y dioramas. Diseños detallados para los verdaderos coleccionistas.',
    tags: ['Anime', 'Videojuegos', 'Comics'],
    image: '/images/duende.png',
    accent: '#000000',
    glow: 'rgba(0,0,0,0.15)',
    gradient: 'linear-gradient(135deg, #E4E4E7 0%, #D4D4D8 100%)',
    number: '03',
    ctaLabel: 'Explorar',
    href: '/catalogo',
  },
]

export function Collections() {
  // Reducimos el alto del contenedor para que la zona "no sea tan grande"
  // Pasamos de h-[300vh] a h-[200vh]. Sigue siendo scroll horizontal, pero fluye más rápido.
  const wrapperRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  })

  // Mapeamos scroll vertical a horizontal (usamos números para que el spring funcione)
  const rawX = useTransform(scrollYProgress, [0, 1], [0, -200])
  const springX = useSpring(rawX, { stiffness: 150, damping: 30, mass: 0.5 })
  const x = useTransform(springX, (val) => `${val}vw`)

  // Progress dots para saber en qué colección estamos
  const card1 = useTransform(scrollYProgress, [0, 0.33], [1, 0])
  const card2 = useTransform(scrollYProgress, [0.25, 0.5, 0.75], [0, 1, 0])
  const card3 = useTransform(scrollYProgress, [0.67, 1], [0, 1])
  const cardOpacities = [card1, card2, card3]

  return (
    <div id="colecciones" className="bg-white text-black relative z-10">
      {/* Cabecera de la sección (estática) */}
      <SmoothSection className="pt-32 pb-0 px-6 md:px-14 text-center">
        <RevealOnScroll>
          <span className="inline-block font-dm text-xs uppercase tracking-[3px] text-zinc-500 mb-4 font-semibold">
            Nuestras Colecciones
          </span>
        </RevealOnScroll>
        <div className="overflow-visible flex justify-center">
          <SplitText
            text="Arte que trasciende"
            variant="slide-up"
            className="font-grotesk font-bold text-black justify-center"
            style={{ fontSize: 'clamp(36px, 5vw, 64px)', lineHeight: '1.05' }}
          />
        </div>
        <RevealOnScroll delay={0.2}>
          <p className="font-dm text-zinc-500 text-base mt-4 max-w-md mx-auto">
            Tres universos distintos. Un solo nivel de calidad.
          </p>
        </RevealOnScroll>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mt-16 mb-24 md:mb-32"
        >
          <h2 className="font-grotesk font-black text-black leading-none tracking-tight mb-6" style={{ fontSize: 'clamp(48px, 8vw, 120px)' }}>
            Nuestras Colecciones
          </h2>
        </motion.div>
      </SmoothSection>

      {/* ZONA DE SCROLL HORIZONTAL (Pinned) */}
      <div ref={wrapperRef} className="relative h-[200vh]">
        <div className="sticky top-0 h-screen overflow-hidden flex items-center">
          
          {/* Pista horizontal que se desplaza */}
          <motion.div style={{ x }} className="flex will-change-transform h-full">
            {COLLECTIONS.map((col, index) => (
              <CollectionSlide key={col.id} col={col} index={index} scrollYProgress={scrollYProgress} />
            ))}
          </motion.div>

          {/* Indicadores de progreso (bolitas) */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
            {COLLECTIONS.map((col, i) => (
              <motion.div
                key={col.id}
                style={{ opacity: cardOpacities[i], backgroundColor: col.accent }}
                className="h-1.5 rounded-full transition-all duration-300"
                animate={{ width: 32 }}
                initial={{ width: 8 }}
              />
            ))}
          </div>

          {/* Contador gigante de fondo */}
          <div className="absolute top-8 right-8 flex flex-col items-end gap-1 z-20 pointer-events-none">
            {COLLECTIONS.map((_, i) => (
              <motion.div
                key={i}
                style={{ opacity: cardOpacities[i] }}
                className="font-grotesk font-bold text-black/5 text-[100px] leading-none"
              >
                {String(i + 1).padStart(2, '0')}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function CollectionSlide({
  col,
  index,
  scrollYProgress,
}: {
  col: (typeof COLLECTIONS)[number]
  index: number
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress']
}) {
  const [hovered, setHovered] = React.useState(false)

  // Cada slide tiene un ligero fade-in/out cuando entra al viewport (basado en scroll)
  const start = index / COLLECTIONS.length
  const end = (index + 1) / COLLECTIONS.length
  const slideProgress = useTransform(scrollYProgress, [start, end], [0, 1])
  const slideOpacity = useTransform(slideProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.3])

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        opacity: slideOpacity,
        width: '100vw',
        height: '100vh',
        background: col.gradient,
        flexShrink: 0,
      }}
      className="relative flex items-center overflow-hidden"
    >
      {/* Background glow radiante detrás de la escena */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: hovered
            ? `radial-gradient(ellipse 60% 80% at 60% 50%, ${col.glow} 0%, transparent 70%)`
            : `radial-gradient(ellipse 40% 60% at 60% 50%, ${col.glow.replace('0.35', '0.1').replace('0.3', '0.08')} 0%, transparent 70%)`,
        }}
        transition={{ duration: 0.5 }}
      />

      {/* Línea separadora izquierda */}
      {index > 0 && (
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-[60%]"
          style={{ background: `linear-gradient(to bottom, transparent, ${col.accent}55, transparent)` }}
        />
      )}

      {/* Contenedor principal de 2 columnas */}
      <div className="relative z-10 w-full h-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center px-8 md:px-16 lg:px-24 gap-8 lg:gap-16">

        {/* COLUMNA IZQUIERDA: Texto */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col"
        >
          <div
            className="inline-flex px-3 py-1 rounded-full mb-6 w-fit text-xs font-dm font-bold uppercase tracking-wider"
            style={{ background: `${col.accent}22`, color: col.accent, border: `1px solid ${col.accent}44` }}
          >
            Colección
          </div>

          <h2 className="font-grotesk font-black text-[clamp(44px,5vw,80px)] text-black leading-none mb-4">
            {col.title}
          </h2>
          <p className="font-grotesk font-medium italic text-xl text-zinc-500 mb-6">
            {col.subtitle}
          </p>
          <p className="font-dm text-zinc-600 text-base leading-relaxed mb-8 max-w-md">
            {col.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-10">
            {col.tags.map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1.5 rounded-lg text-xs font-dm font-medium border"
                style={{ background: `rgba(0,0,0,0.03)`, color: `rgba(0,0,0,0.7)`, borderColor: `rgba(0,0,0,0.1)` }}
              >
                {tag}
              </span>
            ))}
          </div>

          <Link href={col.href} className="w-fit">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: `0 12px 40px rgba(0,0,0,0.15)` }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center px-10 py-4 rounded-full font-dm font-bold text-white text-sm bg-black"
              style={{
                boxShadow: `0 8px 24px rgba(0,0,0,0.1)`,
              }}
            >
              {col.ctaLabel} →
            </motion.button>
          </Link>
        </motion.div>

        {/* COLUMNA DERECHA: Exhibición del modelo 3D */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
          whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="relative flex items-center justify-center h-full w-full py-10"
          style={{ perspective: '1000px' }}
        >
          {/* Contenedor de exhibición estilo "vitrina" 3D */}
          <motion.div
            animate={{ 
              y: hovered ? -10 : 0, 
              rotateX: hovered ? -2 : 0, 
              rotateY: hovered ? 2 : 0 
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="relative w-full max-w-[500px] aspect-[4/5] rounded-[2rem] flex items-center justify-center overflow-hidden"
            style={{
              background: `radial-gradient(ellipse at center, rgba(255,255,255,1) 0%, rgba(244,244,245,1) 70%)`,
              border: `1px solid rgba(0,0,0,0.08)`,
              boxShadow: `0 40px 100px -20px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.8)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Spotlight superior */}
            <div 
              className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 pointer-events-none"
              style={{ background: `radial-gradient(ellipse at top, ${col.accent}44, transparent 70%)` }}
            />

            {/* Pedestal / Suelo brillante inferior */}
            <div 
              className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
              style={{ background: `linear-gradient(to top, ${col.accent}22, transparent)` }}
            />

            {/* Rotating 3D Models */}
            <div className="relative w-[90%] h-[90%] z-10" style={{ transform: 'translateZ(30px)' }}>
              <RotatingModelViewer category={col.id as 'memories' | 'sacred' | 'themes'} />
            </div>

            {/* Scanning line animation */}
            <motion.div
              className="absolute left-0 right-0 h-px pointer-events-none z-20"
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'linear', delay: index * 0.8 }}
              style={{
                background: `linear-gradient(90deg, transparent, ${col.accent}, transparent)`,
                boxShadow: `0 0 12px ${col.accent}`,
              }}
            />
          </motion.div>
        </motion.div>

      </div>
    </motion.div>
  )
}
