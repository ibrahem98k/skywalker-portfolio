import { useRef, useEffect, useCallback } from 'react'
import { useMotionValue, useSpring } from 'framer-motion'
import { FEATURE_FLAGS } from '../config/feature-flags'
import { useReducedMotion } from './use-reduced-motion'

const isPointerFine = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(pointer: fine)').matches

export function useMagnetic({
  strength    = 0.3,
  maxDistance = 100,
  stiffness   = 150,
  damping     = 15,
} = {}) {
  const prefersReduced = useReducedMotion()
  const active = FEATURE_FLAGS.magneticInteractions && !prefersReduced && isPointerFine()

  const ref    = useRef(null)
  const frameRef = useRef(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x    = useSpring(rawX, { stiffness, damping, mass: 0.8 })
  const y    = useSpring(rawY, { stiffness, damping, mass: 0.8 })

  const onMove = useCallback((e) => {
    if (!ref.current) return
    if (frameRef.current) cancelAnimationFrame(frameRef.current)

    frameRef.current = requestAnimationFrame(() => {
      const rect   = ref.current.getBoundingClientRect()
      const cx     = rect.left + rect.width  / 2
      const cy     = rect.top  + rect.height / 2
      const dx     = e.clientX - cx
      const dy     = e.clientY - cy
      const dist   = Math.sqrt(dx * dx + dy * dy)

      if (dist < maxDistance) {
        const pull = (1 - dist / maxDistance) * strength
        rawX.set(Math.max(-15, Math.min(15, dx * pull)))
        rawY.set(Math.max(-15, Math.min(15, dy * pull)))
      }
    })
  }, [maxDistance, strength, rawX, rawY])

  const onLeave = useCallback(() => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current)
    rawX.set(0)
    rawY.set(0)
  }, [rawX, rawY])

  useEffect(() => {
    if (!active || !ref.current) return
    const el = ref.current
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [active, onMove, onLeave])

  if (!active) return { ref, x: 0, y: 0 }
  return { ref, x, y }
}
