import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/use-reduced-motion'
import { FEATURE_FLAGS } from '../../config/feature-flags'

const SIZE = 420

export default function CustomCursor() {
  const prefersReduced = useReducedMotion()
  const cursorRef = useRef(null)

  const shouldRender = FEATURE_FLAGS.customCursor && !prefersReduced

  useEffect(() => {
    if (!shouldRender) return

    const el = cursorRef.current
    if (!el) return

    // Only activate on devices with a fine pointer (desktop mouse)
    const isPointer = window.matchMedia('(pointer: fine)').matches
    if (!isPointer) return

    // Hide the system cursor while our spotlight is active
    document.body.style.cursor = 'none'
    el.style.opacity = '1'

    const move = (e) => {
      el.style.transform = `translate(${e.clientX - SIZE / 2}px, ${e.clientY - SIZE / 2}px)`
    }

    window.addEventListener('mousemove', move, { passive: true })

    return () => {
      window.removeEventListener('mousemove', move)
      document.body.style.cursor = ''
    }
  }, [shouldRender])

  if (!shouldRender) return null

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: SIZE,
        height: SIZE,
        borderRadius: '50%',
        // Radial glow: bright center fading to transparent at edge
        background: [
          'radial-gradient(',
          '  circle,',
          '  rgba(255,255,255,0.20) 0%,',
          '  rgba(255,255,255,0.08) 30%,',
          '  rgba(255,255,255,0.02) 55%,',
          '  transparent 70%',
          ')',
        ].join(''),
        mixBlendMode: 'difference',
        pointerEvents: 'none',
        zIndex: 9999,
        willChange: 'transform',
        // Off-screen + hidden until first mousemove
        transform: `translate(${-SIZE * 2}px, ${-SIZE * 2}px)`,
        opacity: 0,
        transition: 'opacity 0.4s ease',
      }}
    />
  )
}
