'use client'

import * as React from 'react'
import { motion, useInView } from 'motion/react'
import Image from 'next/image'
import { SmoothSection } from '@/components/ui/SmoothSection'
import { RevealOnScroll } from '@/components/ui/RevealOnScroll'
import { GradientText } from '@/components/ui/GradientText'

const SPECS = [
  { label: 'Velocidad Máx.', value: '500mm/s', icon: '⚡' },
  { label: 'Precisión', value: '0.05mm', icon: '🎯' },
  { label: 'Filamentos', value: '16 colores', icon: '🎨' },
  { label: 'Cámara', value: 'IA integrada', icon: '📷' },
]

function LayerScanAnimation() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
      <motion.div
        initial={{ top: '0%' }}
        animate={{ top: '100%' }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        className="absolute left-0 right-0 h-[2px]"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.3), transparent)',
          boxShadow: '0 0 12px 4px rgba(0,0,0,0.1)',
        }}
      />
    </div>
  )
}

export function SocialReels() {
  return (
    <SmoothSection id="tecnologia" className="py-24 px-6 md:px-14 overflow-hidden bg-white text-black relative z-10">
      {/* Ambient blobs */}
      <div
        className="absolute bottom-0 left-0 w-[40vw] h-[40vw] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.03) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center">

        {/* Header */}
        <RevealOnScroll className="text-center mb-16">
          <span className="inline-block font-dm text-xs uppercase tracking-[3px] text-zinc-500 mb-4 font-semibold">
            Tecnología
          </span>
          <h2 className="font-grotesk font-bold text-[clamp(32px,5vw,60px)] tracking-tight text-black leading-tight mb-4">
            Impresión de{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 to-zinc-500">Alta Precisión</span>
          </h2>
          <p className="font-dm text-zinc-600 text-base md:text-lg max-w-xl mx-auto">
            Usamos la Bambu Lab P1S — la impresora más avanzada del mercado — para garantizar que cada figura sea una obra de arte.
          </p>
        </RevealOnScroll>

        {/* Main feature card */}
        <RevealOnScroll variant="fade-scale" className="w-full">
          <div
            className="w-full rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2"
            style={{
              background: 'linear-gradient(135deg, rgba(250,250,250,1) 0%, rgba(244,244,245,1) 100%)',
              border: '1px solid rgba(0,0,0,0.08)',
              backdropFilter: 'blur(16px)',
              boxShadow: '0 32px 80px rgba(0,0,0,0.05)',
            }}
          >
            {/* Left: Printer image with tech overlays */}
            <div className="relative min-h-[400px] lg:min-h-[520px] overflow-hidden">
              <div className="absolute top-5 left-5 z-20 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-dm font-semibold"
                style={{
                  background: 'rgba(255,255,255,0.9)',
                  border: '1px solid rgba(0,0,0,0.1)',
                  backdropFilter: 'blur(8px)',
                  color: '#000000',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-800 animate-pulse" />
                Bambu Lab P1S — Imprimiendo
              </div>

              <Image
                src="/images/bambu-p1s-printing.png"
                alt="Bambu Lab P1S imprimiendo figura 3D con filamento morado"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              {/* Layer scan animation */}
              <LayerScanAnimation />

              {/* Bottom gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
                style={{
                  background: 'linear-gradient(to top, rgba(244,244,245,1), transparent)',
                }}
              />

              {/* Corner badge */}
              <div className="absolute bottom-5 left-5 z-20 flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-dm font-bold"
                style={{
                  background: 'rgba(255,255,255,0.8)',
                  border: '1px solid rgba(0,0,0,0.1)',
                  color: '#000000',
                }}
              >
                🖨️ FDM Multi-material
              </div>
            </div>

            <div className="flex flex-col justify-center p-8 lg:p-12 gap-8">
              <div>
                <h3 className="font-grotesk font-bold text-2xl md:text-3xl text-black mb-3">
                  La herramienta más precisa del mercado
                </h3>
                <p className="font-dm text-zinc-600 text-sm leading-relaxed">
                  La Bambu Lab P1S combina velocidad industrial con precisión de laboratorio. Cada figura que produces tiene resolución de capa de 0.05mm — el estándar más alto disponible en impresión FDM.
                </p>
              </div>

              {/* Specs grid */}
              <div className="grid grid-cols-2 gap-4">
                {SPECS.map((spec, i) => (
                  <RevealOnScroll key={spec.label} delay={i * 0.08} variant="fade-scale">
                    <div
                      className="p-4 rounded-2xl flex flex-col gap-1"
                      style={{
                        background: 'rgba(0,0,0,0.03)',
                        border: '1px solid rgba(0,0,0,0.08)',
                      }}
                    >
                      <span className="text-xl">{spec.icon}</span>
                      <span className="font-grotesk font-bold text-lg text-black">{spec.value}</span>
                      <span className="font-dm text-xs text-zinc-500 uppercase tracking-wide">{spec.label}</span>
                    </div>
                  </RevealOnScroll>
                ))}
              </div>

              <div className="flex items-center gap-3 px-5 py-3 rounded-2xl w-fit"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,1), rgba(244,244,245,1))',
                  border: '1px solid rgba(0,0,0,0.1)',
                }}
              >
                <div className="relative">
                  <div className="w-3 h-3 rounded-full bg-zinc-800" />
                  <div className="absolute inset-0 rounded-full bg-zinc-800 animate-ping opacity-40" />
                </div>
                <span className="font-dm text-sm text-black font-medium">
                  Producción activa — Nuevos pedidos disponibles
                </span>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Bottom reference card — before/after concept */}
        <RevealOnScroll className="w-full mt-8">
          <div
            className="w-full rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 text-center md:text-left"
            style={{
              background: 'rgba(250,250,250,1)',
              border: '1px solid rgba(0,0,0,0.1)',
            }}
          >
            <div className="text-3xl flex-shrink-0">🎨</div>
            <div className="flex-1">
              <p className="font-grotesk font-semibold text-black text-sm mb-1">
                Del boceto a la pieza final
              </p>
              <p className="font-dm text-zinc-600 text-xs leading-relaxed">
                Nuestros artistas 3D modelan tu idea digitalmente antes de imprimir. Recibes previsualizaciones y apruebas el diseño antes de que empiece la máquina.
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <Image
                src="/images/duende-limpio.png"
                alt="Ejemplo de boceto 3D"
                width={80}
                height={80}
                className="rounded-xl object-contain bg-black/5 p-2"
              />
              <span className="text-zinc-400 text-xl">→</span>
              <div
                className="w-20 h-20 rounded-xl flex items-center justify-center text-3xl"
                style={{ background: 'rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.1)' }}
              >
                🖨️
              </div>
            </div>
          </div>
        </RevealOnScroll>

      </div>
    </SmoothSection>
  )
}
