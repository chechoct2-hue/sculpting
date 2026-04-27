'use client'

import * as React from 'react'
import { motion, useScroll, useTransform, useInView, useSpring } from 'motion/react'
import { STEPS } from '@/lib/constants'
import { SmoothSection } from '@/components/ui/SmoothSection'
import { SplitText } from '@/components/ui/SplitText'
import { RevealOnScroll } from '@/components/ui/RevealOnScroll'

export function Process() {
  const sectionRef = React.useRef<HTMLDivElement>(null)
  const svgRef = React.useRef<SVGPathElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 20%'],
  })

  // SVG path drawing — stroke-dashoffset driven by scroll
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1])
  const springPathLength = useSpring(pathLength, { stiffness: 80, damping: 25 })

  return (
    <SmoothSection id="proceso" className="py-28 px-6 md:px-14">
      <div ref={sectionRef} className="max-w-5xl mx-auto">

        {/* Header */}
        <RevealOnScroll className="text-center mb-20">
          <span className="inline-block font-dm text-xs uppercase tracking-[3px] text-purple-light mb-4 font-semibold">
            Nuestro Proceso
          </span>
          <div className="overflow-visible flex justify-center">
            <SplitText
              text="Cómo Funciona Tu Escultura"
              variant="scale-up"
              className="font-grotesk font-bold text-white justify-center"
              style={{ fontSize: 'clamp(32px, 4.5vw, 60px)', lineHeight: 1.1 }}
            />
          </div>
          <p className="font-dm text-cream/45 text-lg max-w-xl mx-auto mt-4">
            Del concepto a tus manos en cuatro momentos mágicos.
          </p>
        </RevealOnScroll>

        {/* Steps with SVG connector */}
        <div className="relative">
          {/* SVG path — draws itself on scroll (desktop only) */}
          <svg
            className="hidden md:block absolute left-1/2 top-0 -translate-x-1/2 h-full w-4 overflow-visible pointer-events-none"
            viewBox="0 0 4 600"
            preserveAspectRatio="none"
          >
            {/* Background track */}
            <path
              d="M2 0 L2 600"
              stroke="rgba(168,85,247,0.1)"
              strokeWidth="1"
              fill="none"
            />
            {/* Animated fill */}
            <motion.path
              ref={svgRef}
              d="M2 0 L2 600"
              stroke="url(#pathGrad)"
              strokeWidth="2"
              fill="none"
              style={{ pathLength: springPathLength }}
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="pathGrad" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
                <stop offset="0%" stopColor="#C084FC" />
                <stop offset="50%" stopColor="#A855F7" />
                <stop offset="100%" stopColor="#6B21A8" />
              </linearGradient>
            </defs>
          </svg>

          {/* Steps */}
          <div className="flex flex-col gap-20 md:gap-28 relative z-10">
            {STEPS.map((step, index) => (
              <ProcessStep key={step.number} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>
    </SmoothSection>
  )
}

function ProcessStep({
  step,
  index,
}: {
  step: { number: string; icon: string; title: string; description: string }
  index: number
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' })
  const isEven = index % 2 === 0
  const isBambuStep = index === 2

  // Clip-path reveal for each step
  const clipVariants = {
    hidden: {
      clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)',
      opacity: 0,
    },
    visible: {
      clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
      opacity: 1,
      transition: {
        duration: 0.8,
        delay: 0.1,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${isEven ? '' : 'md:flex-row-reverse'}`}
    >
      {/* Step orb */}
      <div className="w-full md:w-1/2 flex justify-center">
        <motion.div
          animate={
            isInView && isBambuStep
              ? {
                  boxShadow: [
                    '0 0 20px rgba(168,85,247,0.3), 0 0 0 0 rgba(168,85,247,0)',
                    '0 0 60px rgba(168,85,247,0.7), 0 0 0 20px rgba(168,85,247,0.05)',
                    '0 0 20px rgba(168,85,247,0.3), 0 0 0 0 rgba(168,85,247,0)',
                  ],
                  scale: isBambuStep ? [1, 1.06, 1] : 1,
                }
              : isInView
              ? { boxShadow: '0 0 20px rgba(107,33,168,0.2)' }
              : {}
          }
          transition={
            isBambuStep
              ? { duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }
              : {}
          }
          className="relative w-36 h-36 md:w-56 md:h-56 rounded-full flex items-center justify-center text-6xl md:text-8xl cursor-default"
          style={{
            background: 'linear-gradient(135deg, rgba(45,31,74,0.9) 0%, rgba(26,16,48,0.95) 100%)',
            border: '1px solid rgba(168,85,247,0.2)',
          }}
          whileHover={{ scale: 1.08 }}
        >
          {/* Step number */}
          <span
            className="absolute -top-3 -right-3 w-10 h-10 rounded-full flex items-center justify-center font-grotesk font-black text-sm text-white z-10"
            style={{ background: 'linear-gradient(135deg, #A855F7, #6B21A8)' }}
          >
            {step.number}
          </span>

          {step.icon}

          {/* Bambu step: animated rings */}
          {isBambuStep && isInView && (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-[-8px] rounded-full border-2 border-dashed border-purple-light/25 pointer-events-none"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-[-20px] rounded-full border border-dashed border-purple/15 pointer-events-none"
              />
            </>
          )}
        </motion.div>
      </div>

      {/* Text — clip-path reveal */}
      <motion.div
        className={`w-full md:w-1/2 text-center md:text-left ${isEven ? 'md:pr-8' : 'md:pl-8'}`}
        variants={clipVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <h3 className="font-grotesk font-bold text-2xl md:text-4xl text-white mb-3 hover:text-purple-glow transition-colors duration-300 cursor-default">
          {step.title}
        </h3>
        <p className="font-dm text-cream/45 text-base md:text-lg leading-relaxed max-w-sm mx-auto md:mx-0">
          {step.description}
        </p>

        {isBambuStep && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-dm font-semibold"
            style={{
              background: 'rgba(107,33,168,0.2)',
              border: '1px solid rgba(168,85,247,0.35)',
              color: '#C084FC',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-purple-light animate-pulse" />
            Bambu Lab P1S — Precisión 0.05mm
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  )
}
