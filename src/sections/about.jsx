import { lazy, Suspense, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/use-reduced-motion'
import { useSectionReveal } from '../hooks/use-section-reveal'
import { PERSONAL_INFO, SKILLS } from '../data/constants'
import { FEATURE_FLAGS } from '../config/feature-flags'

const LightRays = lazy(() => import('../components/react-bits/LightRays'))

const BIO_SENTENCES = PERSONAL_INFO.bio
  .split(/(?<=\.)\s+/)
  .filter(Boolean)

/* Variant function — delay injected via custom prop */
const skillReveal = {
  hidden:  { opacity: 0, y: 16 },
  visible: (delay) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.0, 0.0, 0.2, 1.0], delay },
  }),
}

export default function About() {
  const prefersReduced = useReducedMotion()
  const { ref, isRevealed, shouldAnimate, getStaggerDelay } = useSectionReveal(0.3)
  const na       = !shouldAnimate
  const revealed = isRevealed

  const [isDesktop, setIsDesktop] = useState(false)
  useEffect(() => {
    setIsDesktop(window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches)
  }, [])

  const showRays = FEATURE_FLAGS.webglPolish && !prefersReduced && isDesktop

  return (
    <section
      id="about"
      ref={ref}
      aria-label="About Ibrahem Khalil"
      className="relative py-32 md:py-40 px-6 overflow-hidden"
    >
      {/* ── LightRays atmospheric background ── */}
      {showRays && (
        <Suspense fallback={null}>
          <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
            <LightRays
              raysOrigin="top-center"
              raysColor="#b8a070"
              raysSpeed={0.7}
              lightSpread={0.65}
              rayLength={1.2}
              followMouse={true}
              mouseInfluence={0.08}
              noiseAmount={0.05}
              distortion={0.02}
              fadeDistance={0.85}
              saturation={0.9}
            />
          </div>
        </Suspense>
      )}

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-12 md:gap-20">

          {/* ── Left column: label + accent line ── */}
          <div className="flex flex-col pt-1">

            {/* index 0 — eyebrow label */}
            <motion.span
              initial={na ? false : { opacity: 0, y: 24 }}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={na ? undefined : { duration: 0.7, ease: [0.0, 0.0, 0.2, 1.0], delay: getStaggerDelay(0) / 1000 }}
              className="font-mono tracking-[0.3em] uppercase text-text-secondary mb-5"
              style={{ fontSize: '0.75rem' }}
            >
              About
            </motion.span>

            {/* index 3 — decorative gold line */}
            <motion.div
              aria-hidden="true"
              initial={na ? false : { scaleX: 0, opacity: 0 }}
              animate={revealed ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
              transition={na ? undefined : { duration: 0.6, ease: [0.65, 0, 0.35, 1], delay: getStaggerDelay(3) / 1000 }}
              className="h-px bg-accent-gold"
              style={{ transformOrigin: 'left' }}
            />
          </div>

          {/* ── Right column: bio + skills ── */}
          <div>

            {/* index 1 — bio sentences, each staggered from section reveal */}
            <div className="mb-16 space-y-4" data-cursor="read">
              {BIO_SENTENCES.map((sentence, i) => (
                <motion.p
                  key={i}
                  initial={na ? false : { opacity: 0, y: 24 }}
                  animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  transition={na ? undefined : {
                    duration: 0.7,
                    ease: [0.0, 0.0, 0.2, 1.0],
                    delay: (getStaggerDelay(1) + i * 120) / 1000,
                  }}
                  className="text-body text-text-secondary"
                  style={{ fontSize: 'clamp(1rem, 1.5vw, 1.125rem)', lineHeight: 1.85 }}
                >
                  {sentence}
                </motion.p>
              ))}
            </div>

            {/* index 2 — Technologies label */}
            <motion.span
              initial={na ? false : { opacity: 0, y: 20 }}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={na ? undefined : { duration: 0.6, ease: [0.0, 0.0, 0.2, 1.0], delay: getStaggerDelay(2) / 1000 }}
              className="block font-mono tracking-[0.3em] uppercase text-text-secondary mb-8"
              style={{ fontSize: '0.65rem' }}
            >
              Technologies
            </motion.span>

            {/* index 4+ — skill icons, staggered */}
            <div className="flex flex-wrap gap-x-8 gap-y-6">
              {SKILLS.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  custom={(getStaggerDelay(4) + i * 55) / 1000}
                  variants={na ? {} : skillReveal}
                  initial={na ? false : 'hidden'}
                  animate={revealed ? 'visible' : 'hidden'}
                  whileHover={na ? {} : { y: -4, scale: 1.08 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                  className="flex flex-col items-center gap-2 cursor-default group"
                >
                  <i
                    className={`${skill.devicon} colored`}
                    aria-hidden="true"
                    style={{ fontSize: '2rem', lineHeight: 1 }}
                  />
                  <span
                    className="font-mono tracking-widest uppercase text-text-secondary group-hover:text-text-primary transition-colors duration-300"
                    style={{ fontSize: '0.6rem' }}
                  >
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
