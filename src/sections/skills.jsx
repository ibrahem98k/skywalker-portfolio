import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/use-reduced-motion'
import { useSectionReveal } from '../hooks/use-section-reveal'
import { SKILL_CATEGORIES } from '../data/constants'

/* Variant function — delay injected via custom prop */
const iconReveal = {
  hidden:  { opacity: 0, scale: 0.75 },
  visible: (delay) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.0, 0.0, 0.2, 1.0], delay },
  }),
}

const categoryReveal = {
  hidden:  { opacity: 0, y: 30 },
  visible: (delay) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.0, 0.0, 0.2, 1.0], delay },
  }),
}

export default function Skills() {
  const prefersReduced = useReducedMotion()
  const { ref, isRevealed, shouldAnimate, getStaggerDelay } = useSectionReveal(0.15)
  const na       = !shouldAnimate
  const revealed = isRevealed

  return (
    <section
      id="skills"
      ref={ref}
      aria-label="Skills"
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
              Expertise
            </motion.span>

            {/* index 1 — heading */}
            <motion.h2
              initial={na ? false : { opacity: 0, y: 20 }}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={na ? undefined : { duration: 0.75, ease: [0.0, 0.0, 0.2, 1.0], delay: getStaggerDelay(1) / 1000 }}
              className="font-serif text-text-primary leading-none"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.02em' }}
            >
              Skills
            </motion.h2>
          </div>

          {/* index 1 — count */}
          <motion.span
            aria-hidden="true"
            initial={na ? false : { opacity: 0 }}
            animate={revealed ? { opacity: 1 } : { opacity: 0 }}
            transition={na ? undefined : { duration: 0.6, delay: getStaggerDelay(1) / 1000 }}
            className="font-mono text-text-secondary pb-1"
            style={{ fontSize: '0.75rem' }}
          >
            {String(SKILL_CATEGORIES.length).padStart(2, '0')}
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

        {/* ── 2×2 category grid — index 3+ ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {SKILL_CATEGORIES.map((category, ci) => (
            <motion.div
              key={category.label}
              custom={(getStaggerDelay(3) + ci * 120) / 1000}
              variants={na ? {} : categoryReveal}
              initial={na ? false : 'hidden'}
              animate={revealed ? 'visible' : 'hidden'}
              className="flex flex-col"
            >
              {/* Category label */}
              <span
                className="font-mono tracking-[0.3em] uppercase text-text-secondary mb-3"
                style={{ fontSize: '0.7rem' }}
              >
                {category.label}
              </span>

              {/* Separator */}
              <div className="h-px bg-border mb-7" />

              {/* Icon grid */}
              <div className="flex flex-wrap gap-x-7 gap-y-5">
                {category.skills.map((skill, si) => (
                  <motion.div
                    key={skill.name}
                    custom={(getStaggerDelay(3) + ci * 120 + 200 + si * 50) / 1000}
                    variants={na ? {} : iconReveal}
                    initial={na ? false : 'hidden'}
                    animate={revealed ? 'visible' : 'hidden'}
                    whileHover={na ? {} : { y: -4, scale: 1.1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                    className="flex flex-col items-center gap-2 cursor-default group"
                  >
                    <i
                      className={`${skill.devicon} colored`}
                      aria-hidden="true"
                      style={{ fontSize: '1.875rem', lineHeight: 1 }}
                    />
                    <span
                      className="font-mono tracking-widest uppercase text-text-secondary group-hover:text-text-primary transition-colors duration-300"
                      style={{ fontSize: '0.58rem' }}
                    >
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
