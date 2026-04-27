'use client'

import * as React from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { FOR_WHO_WORDS } from '@/lib/constants'
import { GradientText } from '@/components/ui/GradientText'
import { SmoothSection } from '@/components/ui/SmoothSection'

export function ForWho() {
  const [wordIndex, setWordIndex] = React.useState(0)

  React.useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % FOR_WHO_WORDS.length)
    }, 2200)
    return () => clearInterval(interval)
  }, [])

  const currentWord = FOR_WHO_WORDS[wordIndex]

  return (
    <SmoothSection className="text-center py-32 px-6 md:px-14 overflow-hidden isolate bg-white text-black relative z-10">
      {/* Clip-path reveal — opens from center as section enters view */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ clipPath: 'circle(0% at 50% 50%)' }}
        whileInView={{ clipPath: 'circle(150% at 50% 50%)' }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0,0,0,0.03) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="block font-dm uppercase tracking-[4px] text-zinc-500 text-xs mb-8 font-semibold"
        >
          Hecho Pensando En
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-grotesk font-bold tracking-tight leading-none text-black flex flex-nowrap items-center justify-center gap-4 whitespace-nowrap"
          style={{ fontSize: 'clamp(36px, 5.5vw, 76px)' }}
        >
          <span className="flex-shrink-0">Para</span>
          <span className="relative inline-flex items-center justify-center" style={{ minWidth: '10ch' }}>
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIndex}
                initial={{ opacity: 0, y: 30, filter: 'blur(10px)', rotateX: -30 }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)', rotateX: 0 }}
                exit={{ opacity: 0, y: -30, filter: 'blur(10px)', rotateX: 30 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex items-center justify-center whitespace-nowrap"
                style={{ perspective: '600px' }}
              >
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 to-zinc-400">{currentWord}</span>
              </motion.span>
            </AnimatePresence>
            {/* Stable spacer — matches longest word */}
            <span className="invisible whitespace-nowrap">Coleccionistas ✨</span>
          </span>
        </motion.h2>

        {/* Progress dots */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex justify-center gap-2 mt-10"
        >
          {FOR_WHO_WORDS.map((_, i) => (
            <motion.div
              key={i}
              animate={{
                width: i === wordIndex ? 28 : 8,
                backgroundColor: i === wordIndex ? '#000000' : 'rgba(0,0,0,0.1)',
                boxShadow: i === wordIndex ? '0 0 8px rgba(0,0,0,0.2)' : 'none',
              }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="h-2 rounded-full cursor-pointer"
              onClick={() => setWordIndex(i)}
            />
          ))}
        </motion.div>
      </div>
    </SmoothSection>
  )
}
