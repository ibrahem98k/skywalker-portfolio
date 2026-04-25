import { useRef, useState, useEffect, useCallback } from 'react'
import { FEATURE_FLAGS } from '../config/feature-flags'
import { useReducedMotion } from './use-reduced-motion'

/* Stagger schedule (ms) by semantic index:
   0 = heading / eyebrow label
   1 = sub-text / secondary heading
   2 = body / primary content
   3 = decorative accents
   4+ = each extra step adds STEP_MS */
const DELAYS = [0, 150, 350, 450]
const STEP   = 100

export function useSectionReveal(threshold = 0.3) {
  const ref            = useRef(null)
  const prefersReduced = useReducedMotion()
  const isMobile       = useRef(
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 767px)').matches
      : false
  )

  /* Animations run only when flag is on AND motion is acceptable */
  const shouldAnimate = FEATURE_FLAGS.sectionTransitions && !prefersReduced

  /* Start already-revealed when animation is disabled */
  const [isRevealed, setIsRevealed] = useState(!shouldAnimate)

  useEffect(() => {
    if (isRevealed) return
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true)
          observer.disconnect()   // one-time per session, never replays
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [isRevealed, threshold])

  /* Returns delay in ms for the element at the given semantic index.
     Mobile devices get 30% shorter delays to avoid feeling sluggish. */
  const getStaggerDelay = useCallback(
    (index) => {
      if (!shouldAnimate) return 0
      const ms =
        index < DELAYS.length
          ? DELAYS[index]
          : DELAYS.at(-1) + (index - DELAYS.length + 1) * STEP
      return isMobile.current ? Math.round(ms * 0.7) : ms
    },
    [shouldAnimate]
  )

  return { ref, isRevealed, shouldAnimate, prefersReduced, getStaggerDelay }
}
