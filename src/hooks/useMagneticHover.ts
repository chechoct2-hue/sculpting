import { useRef, useCallback } from 'react'
import { useMotionValue, useSpring } from 'motion/react'

interface UseMagneticHoverOptions {
  strength?: number
  springConfig?: { stiffness: number; damping: number }
}

/**
 * useMagneticHover — adds a magnetic pull effect to elements.
 * The element gently "follows" the cursor when hovering nearby.
 *
 * @example
 * const { ref, x, y } = useMagneticHover({ strength: 0.3 })
 * <motion.button ref={ref} style={{ x, y }}>CTA</motion.button>
 */
export function useMagneticHover({
  strength = 0.25,
  springConfig = { stiffness: 250, damping: 20 },
}: UseMagneticHoverOptions = {}) {
  const ref = useRef<HTMLElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, springConfig)
  const y = useSpring(rawY, springConfig)

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      rawX.set((e.clientX - cx) * strength)
      rawY.set((e.clientY - cy) * strength)
    },
    [rawX, rawY, strength]
  )

  const onMouseLeave = useCallback(() => {
    rawX.set(0)
    rawY.set(0)
  }, [rawX, rawY])

  return { ref, x, y, onMouseMove, onMouseLeave }
}
