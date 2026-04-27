'use client'

import * as React from 'react'
import { motion } from 'motion/react'
import { BRAND } from '@/lib/constants'
import { SmoothSection } from '@/components/ui/SmoothSection'

export function Quote() {
  return (
    <SmoothSection className="py-28 px-6 md:px-14 text-center overflow-hidden bg-black text-white relative z-10">
      {/* Clip-path reveal: polygon wipe left-to-right */}
      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0 }}
        whileInView={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className="relative rounded-3xl px-10 py-16 md:px-16 md:py-20 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(39,39,42,0.4) 0%, rgba(24,24,27,0.8) 50%, rgba(39,39,42,0.3) 100%)',
            border: '1px solid rgba(255,255,255,0.1)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            boxShadow: '0 24px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)',
          }}
        >
          {/* Shimmer */}
          <div
            className="absolute inset-0 rounded-3xl pointer-events-none opacity-20"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)',
              backgroundSize: '200% auto',
              animation: 'shimmer 4s linear infinite',
            }}
          />

          {/* Decorative quote mark */}
          <span
            className="absolute -top-8 left-1/2 -translate-x-1/2 font-grotesk font-black text-[160px] leading-none select-none pointer-events-none"
            style={{ color: 'rgba(255,255,255,0.03)' }}
            aria-hidden="true"
          >&ldquo;</span>

          <div className="relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.7, ease: [0.16,1,0.3,1] }}
              className="font-grotesk font-bold text-[clamp(22px,3vw,40px)] text-white leading-snug mb-6"
            >
              Ver tu recuerdo convertido en escultura 3D es una emoción que{' '}
              <span
                className="bg-clip-text text-transparent italic"
                style={{ backgroundImage: 'linear-gradient(135deg, #FFFFFF, #71717A)' }}
              >
                ninguna foto puede replicar.
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, width: 0 }}
              whileInView={{ opacity: 1, width: 'auto' }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex items-center justify-center gap-3 overflow-hidden"
            >
              <div className="w-8 h-px bg-zinc-600" />
              <p className="font-dm text-zinc-400 text-sm font-semibold tracking-widest uppercase whitespace-nowrap">
                El equipo de {BRAND.name}
              </p>
              <div className="w-8 h-px bg-zinc-600" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </SmoothSection>
  )
}
