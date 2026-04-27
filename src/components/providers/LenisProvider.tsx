'use client'

import { ReactLenis } from 'lenis/react'
import { useEffect } from 'react'

interface LenisProviderProps {
  children: React.ReactNode
}

export function LenisProvider({ children }: LenisProviderProps) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.07,          // Lower = smoother (0 = instant, 1 = no smoothing)
        duration: 1.4,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.5,
        infinite: false,
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo ease out
      }}
    >
      {children}
    </ReactLenis>
  )
}
