import * as React from 'react'
import { MARQUEE_ITEMS } from '@/lib/constants'
import { SmoothSection } from '@/components/ui/SmoothSection'

export function Marquee() {
  return (
    <SmoothSection className="overflow-hidden py-16 flex bg-white text-black relative z-10">
      {/* Top separator line */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.1), transparent)',
        }}
      />
      {/* Bottom separator line */}
      <div className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.1), transparent)',
        }}
      />

      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, rgba(255,255,255,1), transparent)' }}
      />
      <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, rgba(255,255,255,1), transparent)' }}
      />

      <div className="flex animate-marquee hover:[animation-play-state:paused] whitespace-nowrap min-w-full">
        <div className="flex items-center justify-around min-w-full">
          {MARQUEE_ITEMS.map((item, index) => (
            <React.Fragment key={`m1-${index}`}>
              <span className="font-grotesk font-semibold text-xl uppercase tracking-[2px] text-zinc-400 mx-12 flex-shrink-0 hover:text-black transition-colors">
                {item}
              </span>
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0 bg-black"
                style={{
                  boxShadow: '0 0 6px rgba(0,0,0,0.2)',
                }}
              />
            </React.Fragment>
          ))}
        </div>
        <div className="flex items-center justify-around min-w-full" aria-hidden="true">
          {MARQUEE_ITEMS.map((item, index) => (
            <React.Fragment key={`m2-${index}`}>
              <span className="font-grotesk font-semibold text-xl uppercase tracking-[2px] text-zinc-400 mx-12 flex-shrink-0 hover:text-black transition-colors">
                {item}
              </span>
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0 bg-black"
                style={{
                  boxShadow: '0 0 6px rgba(0,0,0,0.2)',
                }}
              />
            </React.Fragment>
          ))}
        </div>
      </div>
    </SmoothSection>
  )
}
