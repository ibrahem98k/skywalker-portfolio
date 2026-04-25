import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useReducedMotion } from '../hooks/use-reduced-motion'
import MagneticButton from '../components/ui/magnetic-button'

export default function NotFoundPage() {
  const prefersReduced = useReducedMotion()
  const na = prefersReduced

  const fadeUp = (delay, extraProps = {}) => ({
    initial:    na ? false : { opacity: 0, y: 24 },
    animate:    { opacity: 1, y: 0 },
    transition: na ? undefined : {
      duration: 0.7,
      ease: [0.0, 0.0, 0.2, 1.0],
      delay: delay / 1000,
    },
    ...extraProps,
  })

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      aria-label="404 — Page not found"
    >

      {/* ── Ghost number ───────────────────────────────── */}
      <motion.p
        {...fadeUp(0)}
        aria-hidden="true"
        className="font-serif text-text-primary select-none leading-none"
        style={{
          fontSize: 'clamp(7rem, 24vw, 20rem)',
          opacity: 0.07,
          marginBottom: '-0.12em',
          letterSpacing: '-0.04em',
        }}
      >
        404
      </motion.p>

      {/* ── Gold accent line ───────────────────────────── */}
      <motion.div
        aria-hidden="true"
        initial={na ? false : { scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={na ? undefined : { duration: 0.6, ease: [0.65, 0, 0.35, 1], delay: 0.15 }}
        className="h-px bg-accent-gold mb-8"
        style={{ width: '40px', transformOrigin: 'left' }}
      />

      {/* ── Eyebrow ────────────────────────────────────── */}
      <motion.span
        {...fadeUp(250)}
        className="block font-mono tracking-[0.35em] uppercase text-text-secondary mb-7"
        style={{ fontSize: '0.6rem' }}
      >
        Error · Page Not Found
      </motion.span>

      {/* ── Message ────────────────────────────────────── */}
      <motion.p
        {...fadeUp(400)}
        className="text-text-secondary leading-relaxed max-w-sm mb-3"
        style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)', lineHeight: 1.8 }}
      >
        The coordinates you entered don't exist in this system.
      </motion.p>

      <motion.p
        {...fadeUp(520)}
        className="font-mono text-text-secondary mb-14"
        style={{ fontSize: '0.75rem', letterSpacing: '0.12em', opacity: 0.55 }}
      >
        No data.&nbsp;&nbsp;No signal.&nbsp;&nbsp;Nothing.
      </motion.p>

      {/* ── Back home CTA ──────────────────────────────── */}
      <motion.div {...fadeUp(680)}>
        <MagneticButton strength={0.35} maxDistance={90}>
          <Link
            to="/"
            aria-label="Return to home page"
            className={[
              'inline-flex items-center gap-4 px-8 py-4',
              'border border-border',
              'font-mono tracking-widest uppercase text-text-secondary',
              'hover:text-text-primary hover:border-text-primary',
              'transition-[color,border-color] duration-200',
              'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-gold',
              'rounded-sm group',
            ].join(' ')}
            style={{ fontSize: '0.65rem' }}
          >
            <span
              aria-hidden="true"
              className="block h-px w-4 bg-current transition-[width] duration-200 ease-out group-hover:w-8"
            />
            Return to Home
          </Link>
        </MagneticButton>
      </motion.div>

    </main>
  )
}
