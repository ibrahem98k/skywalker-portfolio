import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { useReducedMotion } from '../hooks/use-reduced-motion'
import DecryptedText from '../components/react-bits/DecryptedText'
import MagneticButton from '../components/ui/magnetic-button'
import { PERSONAL_INFO } from '../data/constants'

const { name: NAME, tagline: TAGLINE, roles: ROLES } = PERSONAL_INFO

export default function Hero() {
  const prefersReduced           = useReducedMotion()
  const nameRef                  = useRef(null)
  const [roleIndex, setRoleIndex] = useState(0)

  /* ── GSAP name reveal ────────────────────────────────────────────
     Desktop: per-character stagger with skewX
     Mobile:  per-word stagger (avoids perf hit on low-end devices)  */
  useEffect(() => {
    if (prefersReduced || !nameRef.current) return

    const el     = nameRef.current
    const mobile = window.matchMedia('(max-width: 767px)').matches

    const ctx = gsap.context(() => {
      if (mobile) {
        el.innerHTML = NAME.split(' ')
          .map(w => `<span style="display:inline-block">${w}</span>`)
          .join(' ')

        gsap.fromTo(
          el.querySelectorAll('span'),
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, stagger: 0.12, duration: 0.9, ease: 'power3.out', delay: 0.2 }
        )
      } else {
        el.innerHTML = NAME.split('').map(c =>
          c === ' '
            ? ' '
            : `<span style="display:inline-block;will-change:transform">${c}</span>`
        ).join('')

        gsap.fromTo(
          el.querySelectorAll('span'),
          { opacity: 0, y: 60, skewX: 8 },
          { opacity: 1, y: 0, skewX: 0, stagger: 0.03, duration: 0.9, ease: 'power3.out', delay: 0.2 }
        )
      }
    })

    return () => ctx.revert()
  }, [prefersReduced])

  /* ── Role cycling ────────────────────────────────────────────────
     4 500 ms visible time + 400 ms AnimatePresence exit between roles */
  useEffect(() => {
    const duration = prefersReduced ? 3000 : 4500
    const id = setInterval(
      () => setRoleIndex(i => (i + 1) % ROLES.length),
      duration
    )
    return () => clearInterval(id)
  }, [prefersReduced])

  return (
    <section
      aria-label="Hero introduction"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-16"
    >


      {/* ── Main content ─────────────────────────────────────────── */}
      <div className="relative z-10 text-center max-w-5xl mx-auto w-full">

        {/* Name — GSAP char/word stagger on desktop/mobile */}
        <h1
          aria-label={NAME}
          className="font-serif leading-none mb-8"
          style={{ fontSize: 'clamp(3.5rem, 8vw, 9rem)', color: '#f0f0f0', letterSpacing: '-0.02em' }}
        >
          {prefersReduced
            ? NAME
            : (
              <span
                ref={nameRef}
                aria-hidden="true"
                style={{ opacity: 0 }}
              >
                {NAME}
              </span>
            )
          }
        </h1>

        {/* Role cycle — DecryptedText (normal) / plain swap (reduced) */}
        <div
          className="flex items-center justify-center mb-10"
          style={{ minHeight: '2.5rem' }}
          aria-live="polite"
          aria-atomic="true"
        >
          {prefersReduced ? (
            <span className="font-mono tracking-widest uppercase text-text-primary"
              style={{ fontSize: 'clamp(1.1rem, 2vw, 1.5rem)' }}>
              {ROLES[roleIndex]}
            </span>
          ) : (
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1.0] }}
                className="inline-block"
              >
                <DecryptedText
                  text={ROLES[roleIndex]}
                  animateOn="view"
                  sequential
                  speed={45}
                  revealDirection="start"
                  characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*<>{}[]|/"
                  className="text-text-primary"
                  encryptedClassName="text-accent-gold opacity-50"
                  parentClassName="font-mono tracking-widest uppercase"
                  style={{ fontSize: 'clamp(1.1rem, 2vw, 1.5rem)' }}
                />
              </motion.span>
            </AnimatePresence>
          )}
        </div>

        {/* Divider */}
        <motion.div
          aria-hidden="true"
          className="w-12 h-px bg-border mx-auto mb-10"
          initial={prefersReduced ? false : { scaleX: 0, opacity: 0 }}
          animate={prefersReduced ? {} : { scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.0, 0.0, 0.2, 1.0], delay: 0.7 }}
          style={{ transformOrigin: 'left' }}
        />

        {/* Tagline */}
        <motion.p
          className="text-body text-text-secondary max-w-lg mx-auto mb-10 leading-relaxed"
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={prefersReduced ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.0, 0.0, 0.2, 1.0], delay: 0.9 }}
        >
          {TAGLINE}
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={prefersReduced ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.0, 0.0, 0.2, 1.0], delay: 1.1 }}
        >
          <MagneticButton strength={0.35} maxDistance={90}>
            <Link
              to="/#projects"
              aria-label="View my work — navigate to projects section"
              className={[
                'inline-flex items-center gap-4 px-8 py-4',
                'border border-border',
                'text-caption tracking-widest uppercase',
                'text-text-secondary hover:text-text-primary hover:border-text-primary',
                'transition-all duration-200',
                'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-gold',
                'rounded-sm group',
              ].join(' ')}
              style={{ transition: 'color 300ms, border-color 300ms, box-shadow 300ms' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 24px rgba(184,160,112,0.18)' }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none' }}
            >
              View My Work
              <span
                aria-hidden="true"
                className="block h-px w-4 bg-current transition-[width] duration-200 ease-out group-hover:w-8"
              />
            </Link>
          </MagneticButton>
        </motion.div>

      </div>

      {/* ── Scroll indicator ─────────────────────────────────────── */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={prefersReduced ? {} : { opacity: 1 }}
        transition={{ duration: 0.75, delay: 1.8 }}
      >
        <span
          className="text-text-secondary tracking-[0.25em] uppercase"
          style={{ fontSize: '0.625rem' }}
        >
          Scroll
        </span>
        <div className="w-px h-14 bg-gradient-to-b from-text-secondary to-transparent" />
      </motion.div>

    </section>
  )
}
