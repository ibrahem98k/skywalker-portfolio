import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/use-reduced-motion'
import { useSectionReveal } from '../hooks/use-section-reveal'
import { PROJECTS } from '../data/constants'
import ProjectCard from '../components/project-card'

/* Variant function — delay injected via custom prop */
const cardReveal = {
  hidden:  { opacity: 0, y: 50 },
  visible: (delay) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.0, 0.0, 0.2, 1.0], delay },
  }),
}

export default function Projects() {
  const prefersReduced = useReducedMotion()
  const { ref, isRevealed, shouldAnimate, getStaggerDelay } = useSectionReveal(0.15)
  const na       = !shouldAnimate
  const revealed = isRevealed

  return (
    <section
      id="projects"
      ref={ref}
      aria-label="Projects"
      className="relative py-32 md:py-40 px-6"
    >
      <div className="max-w-5xl mx-auto">

        {/* ── Section header ── */}
        <div className="flex items-end justify-between mb-6">
          <div>

            {/* index 0 — eyebrow */}
            <motion.span
              initial={na ? false : { opacity: 0 }}
              animate={revealed ? { opacity: 1 } : { opacity: 0 }}
              transition={na ? undefined : { duration: 0.6, delay: getStaggerDelay(0) / 1000 }}
              className="block font-mono tracking-[0.3em] uppercase text-text-secondary mb-3"
              style={{ fontSize: '0.75rem' }}
            >
              Selected Work
            </motion.span>

            {/* index 1 — heading */}
            <motion.h2
              initial={na ? false : { opacity: 0, y: 20 }}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={na ? undefined : { duration: 0.75, ease: [0.0, 0.0, 0.2, 1.0], delay: getStaggerDelay(1) / 1000 }}
              className="font-serif text-text-primary leading-none"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.02em' }}
            >
              Projects
            </motion.h2>
          </div>

          {/* index 1 — count (same level as heading) */}
          <motion.span
            aria-hidden="true"
            initial={na ? false : { opacity: 0 }}
            animate={revealed ? { opacity: 1 } : { opacity: 0 }}
            transition={na ? undefined : { duration: 0.6, delay: getStaggerDelay(1) / 1000 }}
            className="font-mono text-text-secondary pb-1"
            style={{ fontSize: '0.75rem' }}
          >
            {String(PROJECTS.length).padStart(2, '0')}
          </motion.span>
        </div>

        {/* index 2 — divider */}
        <motion.div
          aria-hidden="true"
          initial={na ? false : { scaleX: 0, opacity: 0 }}
          animate={revealed ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          transition={na ? undefined : { duration: 0.7, ease: [0.65, 0, 0.35, 1], delay: getStaggerDelay(2) / 1000 }}
          className="h-px bg-border mb-16 md:mb-20"
          style={{ transformOrigin: 'left' }}
        />

        {/* ── Card grid — index 3+ ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              custom={(getStaggerDelay(3) + i * 150) / 1000}
              variants={na ? {} : cardReveal}
              initial={na ? false : 'hidden'}
              animate={revealed ? 'visible' : 'hidden'}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
