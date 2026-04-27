'use client'

import * as React from 'react'
import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'

interface ImageSliderProps {
  beforeImage: string
  afterImage: string
  alt?: string
}

export function ImageSlider({ beforeImage, afterImage, alt = 'Before and After' }: ImageSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100))
    setSliderPosition(percent)
  }

  const onMouseMove = (e: MouseEvent) => {
    if (!isDragging) return
    handleMove(e.clientX)
  }

  const onTouchMove = (e: TouchEvent) => {
    if (!isDragging) return
    handleMove(e.touches[0].clientX)
  }

  const stopDragging = () => {
    setIsDragging(false)
  }

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove)
      window.addEventListener('mouseup', stopDragging)
      window.addEventListener('touchmove', onTouchMove, { passive: false })
      window.addEventListener('touchend', stopDragging)
    } else {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', stopDragging)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', stopDragging)
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', stopDragging)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', stopDragging)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDragging])

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full overflow-hidden select-none cursor-ew-resize group"
      onMouseDown={(e) => {
        setIsDragging(true)
        handleMove(e.clientX)
      }}
      onTouchStart={(e) => {
        setIsDragging(true)
        handleMove(e.touches[0].clientX)
      }}
    >
      {/* After Image (Full background - 3D Sculpt) */}
      <Image
        src={afterImage}
        alt={`${alt} After`}
        fill
        className="object-cover object-center pointer-events-none"
        priority
      />

      {/* Before Image (Top layer - Photo) */}
      <div 
        className="absolute top-0 left-0 bottom-0 right-0 z-10 w-full h-full"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <Image
          src={beforeImage}
          alt={`${alt} Before`}
          fill
          className="object-cover object-center pointer-events-none"
          priority
        />
      </div>

      {/* Slider Line & Handle */}
      <div 
        className="absolute top-0 bottom-0 z-20 flex items-center justify-center -ml-[2px]"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="w-[4px] h-full bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-mint text-mint group-hover:scale-110 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6"/>
              <path d="m15 18-6-6 6-6" transform="rotate(180 12 12)"/>
            </svg>
          </div>
        </div>
      </div>
      
      {/* Labels */}
      <div className="absolute top-6 left-6 z-30 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full text-white font-dm font-bold text-sm tracking-widest border border-white/10 shadow-lg pointer-events-none">
        REALIDAD
      </div>
      <div className="absolute top-6 right-6 z-30 bg-mint/80 backdrop-blur-md px-4 py-2 rounded-full text-ink font-dm font-bold text-sm tracking-widest border border-mint/20 shadow-[0_0_15px_rgba(62,207,172,0.4)] pointer-events-none">
        MODELO 3D
      </div>
    </div>
  )
}
