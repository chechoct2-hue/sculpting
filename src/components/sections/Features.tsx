'use client'

import * as React from 'react'
import { motion } from 'motion/react'
import { FEATURES } from '@/lib/constants'
import { HoverCard } from '@/components/ui/HoverCard'
import { SplitText } from '@/components/ui/SplitText'
import { RevealOnScroll } from '@/components/ui/RevealOnScroll'
import { ImageSlider } from '@/components/ui/ImageSlider'
import { SmoothSection } from '@/components/ui/SmoothSection'

export function Features() {
  return (
    <SmoothSection className="py-28 px-4 md:px-8 overflow-hidden">
      {/* Ambient orb */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(107,33,168,0.15) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row items-center gap-14 lg:gap-20 relative z-10">

        {/* Left: Image Slider */}
        <RevealOnScroll variant="slide-right" className="w-full lg:w-[55%]">
          <div
            className="relative h-[520px] lg:h-[680px] w-full rounded-[2.5rem] overflow-hidden"
            style={{
              border: '1px solid rgba(168,85,247,0.18)',
              boxShadow: '0 0 60px rgba(107,33,168,0.2)',
            }}
          >
            <ImageSlider
              beforeImage="/images/photo-before.png"
              afterImage="/images/sculpture-after.png"
            />
            <div
              className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
              style={{ background: 'linear-gradient(to top, rgba(107,33,168,0.25), transparent)' }}
            />
          </div>
        </RevealOnScroll>

        {/* Right: Features */}
        <div className="w-full lg:w-[45%] flex flex-col gap-6">
          <RevealOnScroll variant="slide-left" className="mb-2">
            <div className="overflow-visible">
              <SplitText
                text="¿Por qué somos diferentes?"
                variant="blur-in"
                className="font-grotesk font-bold text-white"
                style={{ fontSize: 'clamp(28px, 3.5vw, 48px)', lineHeight: 1.1 }}
              />
            </div>
            <p className="font-dm text-cream/45 text-base md:text-lg leading-relaxed mt-4">
              La perfección tecnológica de Bambu Lab junto al cuidado manual de nuestros artistas.
            </p>
          </RevealOnScroll>

          <div className="flex flex-col gap-3">
            {FEATURES.map((feature, index) => (
              <RevealOnScroll key={feature.title} delay={index * 0.08} variant="slide-left">
                <HoverCard
                  glowColor="rgba(168,85,247,0.15)"
                  glowSize={280}
                  tilt={true}
                  tiltStrength={8}
                  className="rounded-2xl p-[1px]"
                  style={{
                    background: 'linear-gradient(135deg, rgba(168,85,247,0.12), rgba(107,33,168,0.04))',
                  }}
                >
                  <div
                    className="flex items-start gap-4 p-4 rounded-2xl transition-all duration-300 group"
                    style={{ background: 'rgba(15,10,26,0.5)' }}
                  >
                    <motion.div
                      whileHover={{
                        backgroundColor: '#6B21A8',
                        boxShadow: '0 0 20px rgba(168,85,247,0.5)',
                      }}
                      className="min-w-[48px] h-[48px] rounded-xl flex items-center justify-center text-2xl flex-shrink-0 transition-all"
                      style={{ background: 'rgba(107,33,168,0.15)' }}
                    >
                      {feature.icon}
                    </motion.div>
                    <div>
                      <h3 className="font-grotesk font-semibold text-base text-white mb-0.5 group-hover:text-purple-glow transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="font-dm text-cream/40 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </HoverCard>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </SmoothSection>
  )
}
