import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { FEATURE_FLAGS } from '../../config/feature-flags'
import { useReducedMotion } from '../../hooks/use-reduced-motion'
import { lenisScrollTo } from '../../lib/lenis-scroll'

const SECTIONS = [
  { id: 'about',    label: 'About'    },
  { id: 'projects', label: 'Projects' },
  { id: 'skills',   label: 'Skills'   },
  { id: 'contact',  label: 'Contact'  },
]

export default function SectionNav() {
  const prefersReduced        = useReducedMotion()
  const { pathname }          = useLocation()
  const [activeId, setActiveId]   = useState('')
  const [hoveredId, setHoveredId] = useState(null)

  /* Only exists on the homepage */
  if (!FEATURE_FLAGS.sectionTransitions || pathname !== '/') return null

  useEffect(() => {
    /* Detection band: central 20% of the viewport height.
       When a section's content enters this band it becomes "active". */
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    )

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [pathname])

  return (
    <nav
      aria-label="Section navigation"
      className="fixed right-8 top-1/2 -translate-y-1/2 z-[9997] hidden md:flex flex-col gap-5"
    >
      {SECTIONS.map(({ id, label }) => {
        const isActive  = activeId === id
        const showLabel = hoveredId === id || isActive

        return (
          <div
            key={id}
            className="flex items-center justify-end gap-3"
            onMouseEnter={() => setHoveredId(id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {/* Label — slides in when hovered or active */}
            <AnimatePresence>
              {showLabel && (
                <motion.span
                  key={`${id}-label`}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 0.18, ease: 'easeOut' }
                  }
                  className="font-mono tracking-[0.22em] uppercase pointer-events-none"
                  style={{
                    fontSize: '0.58rem',
                    color: isActive ? '#b8a070' : 'rgba(255,255,255,0.5)',
                  }}
                >
                  {label}
                </motion.span>
              )}
            </AnimatePresence>

            {/* Dot */}
            <motion.button
              onClick={() => lenisScrollTo(`#${id}`)}
              whileTap={prefersReduced ? {} : { scale: 0.88 }}
              animate={
                isActive
                  ? { scale: 1.4, backgroundColor: '#b8a070' }
                  : { scale: 1,   backgroundColor: 'rgba(255,255,255,0.28)' }
              }
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 400, damping: 25 }
              }
              className="w-1.5 h-1.5 rounded-full flex-shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-gold"
              aria-label={`Scroll to ${label}`}
              aria-current={isActive ? 'true' : undefined}
            />
          </div>
        )
      })}
    </nav>
  )
}
