import { useEffect, useRef } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { FEATURE_FLAGS } from '../../config/feature-flags'
import { useReducedMotion } from '../../hooks/use-reduced-motion'
import { useCursor } from '../../context/cursor-context'

/* ── Ring visual variants (transform + opacity only) ───────────────────── */
const RING = {
  default:         { scale: 1,    backgroundColor: 'rgba(255,255,255,0)',    boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,0.85)' },
  link:            { scale: 2.4,  backgroundColor: 'rgba(255,255,255,0.88)', boxShadow: 'inset 0 0 0 0px rgba(255,255,255,0)'     },
  'project-card':  { scale: 3.6,  backgroundColor: 'rgba(255,255,255,0.90)', boxShadow: 'inset 0 0 0 0px rgba(255,255,255,0)'     },
  'external-link': { scale: 2.8,  backgroundColor: 'rgba(255,255,255,0.85)', boxShadow: 'inset 0 0 0 0px rgba(255,255,255,0)'     },
  read:            { scale: 0.45, backgroundColor: 'rgba(255,255,255,1)',    boxShadow: 'inset 0 0 0 0px rgba(255,255,255,0)'     },
}

/* Labels for states that need them */
const LABELS = {
  'project-card':  'View',
  'external-link': '↗',
}

/* Morph spring — slight overshoot gives the "ease-out warp" feel */
const MORPH = { type: 'spring', stiffness: 300, damping: 20 }

export default function CustomCursor() {
  const prefersReduced          = useReducedMotion()
  const { cursorState, setCursorState } = useCursor()
  const movedRef                = useRef(false)

  /* ── Motion values — ring starts far off-screen so no visible slide-in */
  const mouseX = useMotionValue(-9999)
  const mouseY = useMotionValue(-9999)

  /* Spotlight: looser spring for ambient trailing feel */
  const spotX = useSpring(mouseX, { stiffness: 120, damping: 24 })
  const spotY = useSpring(mouseY, { stiffness: 120, damping: 24 })

  /* Ring: tight spring — micro-lag that reads as physically real */
  const ringX = useSpring(mouseX, { stiffness: 500, damping: 35 })
  const ringY = useSpring(mouseY, { stiffness: 500, damping: 35 })

  useEffect(() => {
    /* Touch / coarse-pointer devices: leave system cursor untouched */
    if (!window.matchMedia('(pointer: fine) and (hover: hover)').matches) return
    if (!FEATURE_FLAGS.customCursor || prefersReduced) return

    document.body.style.cursor = 'none'

    const onMove = (e) => {
      if (!movedRef.current) {
        /* jump() sets value AND resets derived spring positions instantly */
        mouseX.jump(e.clientX)
        mouseY.jump(e.clientY)
        movedRef.current = true
      }
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    const onOver = (e) => {
      const el = e.target

      /* data-cursor attribute takes highest priority */
      const tagged = el.closest('[data-cursor]')
      if (tagged) { setCursorState(tagged.dataset.cursor); return }

      /* External links */
      if (el.closest('a[target="_blank"]')) { setCursorState('external-link'); return }

      /* Any interactive element */
      if (el.closest('a, button')) { setCursorState('link'); return }

      setCursorState('default')
    }

    const onLeave = () => setCursorState('default')

    window.addEventListener('mousemove',    onMove,  { passive: true })
    document.addEventListener('mouseover',  onOver,  { passive: true })
    document.addEventListener('mouseleave', onLeave, { passive: true })

    return () => {
      document.body.style.cursor = ''
      window.removeEventListener('mousemove',    onMove)
      document.removeEventListener('mouseover',  onOver)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [prefersReduced, mouseX, mouseY, setCursorState])

  if (!FEATURE_FLAGS.customCursor || prefersReduced) return null

  const label = LABELS[cursorState]

  return (
    <div aria-hidden="true" style={{ pointerEvents: 'none', userSelect: 'none' }}>

      {/* ── Ambient spotlight ── */}
      <motion.div
        style={{
          position:     'fixed',
          top:          0,
          left:         0,
          x:            spotX,
          y:            spotY,
          translateX:   '-50%',
          translateY:   '-50%',
          width:        420,
          height:       420,
          borderRadius: '50%',
          background:   'radial-gradient(circle, rgba(255,255,255,0.10) 0%, transparent 70%)',
          mixBlendMode: 'difference',
          zIndex:       9998,
        }}
      />

      {/* ── Morphing ring ── */}
      <motion.div
        style={{
          position:     'fixed',
          top:          0,
          left:         0,
          x:            ringX,
          y:            ringY,
          translateX:   '-50%',
          translateY:   '-50%',
          width:        20,
          height:       20,
          borderRadius: '50%',
          mixBlendMode: 'difference',
          zIndex:       99998,
        }}
        animate={RING[cursorState] ?? RING.default}
        transition={MORPH}
      />

      {/* ── State label (View / ↗) — no blend mode so it stays readable ── */}
      <AnimatePresence mode="wait">
        {label && (
          <motion.span
            key={cursorState}
            style={{
              position:      'fixed',
              top:           0,
              left:          0,
              x:             ringX,
              y:             ringY,
              translateX:    '-50%',
              translateY:    '-50%',
              fontSize:      '0.55rem',
              fontFamily:    'monospace',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color:         '#080808',
              zIndex:        99999,
              lineHeight:    1,
            }}
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.82 }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>

    </div>
  )
}
