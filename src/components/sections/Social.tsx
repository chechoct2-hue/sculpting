'use client'

import * as React from 'react'
import { motion } from 'motion/react'
import { Instagram, MessageCircle, Video } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SmoothSection } from '@/components/ui/SmoothSection'
import { SplitText } from '@/components/ui/SplitText'
import { RevealOnScroll } from '@/components/ui/RevealOnScroll'
import { SOCIAL } from '@/lib/constants'

const SOCIAL_CARDS = [
  {
    href: SOCIAL.instagram,
    label: 'Instagram',
    icon: <Instagram size={22} />,
    gradient: 'linear-gradient(135deg, #f9ce34, #ee2a7b, #6228d7)',
    glow: 'rgba(238,42,123,0.35)',
    description: 'Fotos y videos del proceso',
  },
  {
    href: SOCIAL.tiktok,
    label: 'TikTok',
    icon: <Video size={22} />,
    gradient: 'linear-gradient(135deg, #010101, #69c9d0, #ee1d52)',
    glow: 'rgba(105,201,208,0.3)',
    description: 'Timelapse de impresiones',
  },
  {
    href: SOCIAL.whatsapp,
    label: 'WhatsApp',
    icon: <MessageCircle size={22} />,
    gradient: 'linear-gradient(135deg, #25D366, #128C7E)',
    glow: 'rgba(37,211,102,0.35)',
    description: 'Cotiza tu figura ahora',
  },
]

export function Social() {
  return (
    <SmoothSection id="redes" className="py-32 px-6 md:px-14 overflow-hidden text-center">
      {/* Ambient orbs */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[40vh] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(107,33,168,0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        {/* Clip-path reveal from bottom */}
        <motion.div
          className="text-center mb-14 overflow-hidden"
          initial={{ clipPath: 'inset(100% 0 0 0)' }}
          whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
          viewport={{ once: true, margin: '-5% 0px' }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block font-dm text-xs uppercase tracking-[3px] text-purple-light mb-6 font-semibold">
            Comunidad
          </span>
          <div className="overflow-visible flex justify-center">
            <SplitText
              text="Síguenos y ve la magia en vivo"
              variant="slide-up"
              className="font-grotesk font-bold text-white justify-center"
              style={{ fontSize: 'clamp(36px, 6vw, 80px)', lineHeight: 0.95, letterSpacing: '-0.02em' }}
            />
          </div>
        </motion.div>

        {/* Social cards */}
        <div className="flex flex-wrap items-stretch justify-center gap-5 mb-14 w-full">
          {SOCIAL_CARDS.map((card, i) => (
            <RevealOnScroll key={card.label} delay={i * 0.12} variant="fade-scale">
              <a href={card.href} target="_blank" rel="noopener noreferrer" className="block h-full">
                <motion.div
                  whileHover={{ y: -12, scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="relative flex flex-col items-center gap-4 py-8 px-8 rounded-2xl overflow-hidden h-full min-w-[170px]"
                  style={{
                    background: 'rgba(45,31,74,0.5)',
                    border: '1px solid rgba(168,85,247,0.12)',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  {/* Hover glow */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl pointer-events-none opacity-0"
                    whileHover={{ opacity: 1 }}
                    style={{
                      background: `radial-gradient(ellipse at 50% 0%, ${card.glow}, transparent 70%)`,
                    }}
                  />

                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg relative z-10"
                    style={{ background: card.gradient }}
                  >
                    {card.icon}
                  </div>

                  <div className="relative z-10 text-center">
                    <p className="font-grotesk font-bold text-white mb-1">{card.label}</p>
                    <p className="font-dm text-cream/40 text-xs">{card.description}</p>
                  </div>

                  {/* Shimmer border */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    animate={{
                      boxShadow: [
                        `0 0 0 0px ${card.glow}`,
                        `0 0 0 1px ${card.glow}`,
                        `0 0 0 0px ${card.glow}`,
                      ],
                    }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.8 }}
                  />
                </motion.div>
              </a>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll>
          <a href={SOCIAL.whatsapp} target="_blank" rel="noopener noreferrer">
            <Button variant="gradient" className="text-base px-10 py-4 glow-purple-sm hover:glow-purple transition-all font-bold">
              💬 ¡Escríbenos y cotiza tu figura!
            </Button>
          </a>
        </RevealOnScroll>
      </div>
    </SmoothSection>
  )
}
