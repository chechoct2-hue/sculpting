import { useScroll, useTransform, useSpring, MotionValue } from 'motion/react'
import { useRef } from 'react'

interface UseParallaxOptions {
  /** How far (px) to shift the element from top to bottom of scroll range */
  distance?: number
  /** Smoothing — spring stiffness */
  stiffness?: number
  /** Smoothing — spring damping */
  damping?: number
}

/**
 * useParallax — returns a smoothed Y transform that moves an element
 * at a different rate than the scroll.
 *
 * @example
 * const { ref, y } = useParallax({ distance: 80 })
 * <motion.div ref={ref} style={{ y }}>...</motion.div>
 */
export function useParallax({
  distance = 60,
  stiffness = 80,
  damping = 20,
}: UseParallaxOptions = {}): {
  ref: React.RefObject<HTMLElement | null>
  y: MotionValue<number>
} {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const rawY = useTransform(scrollYProgress, [0, 1], [distance / 2, -distance / 2])
  const y = useSpring(rawY, { stiffness, damping })

  return { ref, y }
}
