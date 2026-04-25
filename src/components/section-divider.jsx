import { motion } from 'framer-motion'
import { FEATURE_FLAGS } from '../config/feature-flags'
import { useReducedMotion } from '../hooks/use-reduced-motion'

const VP = { once: true, amount: 0.6 }

export default function SectionDivider({ number, label }) {
  const prefersReduced = useReducedMotion()
  const na = prefersReduced || !FEATURE_FLAGS.sectionTransitions

  return (
    <div aria-hidden="true" className="px-6 py-6 md:py-8">
      <div className="max-w-5xl mx-auto flex items-center gap-5">

        {/* Section number — gold accent */}
        <motion.span
          initial={na ? false : { opacity: 0, x: -12 }}
          whileInView={na ? {} : { opacity: 1, x: 0 }}
          viewport={VP}
          transition={{ duration: 0.4, ease: [0.0, 0.0, 0.2, 1.0] }}
          className="font-mono tracking-widest flex-shrink-0"
          style={{ fontSize: '0.65rem', color: '#b8a070' }}
        >
          {number}
        </motion.span>

        {/* Section label */}
        <motion.span
          initial={na ? false : { opacity: 0, x: -12 }}
          whileInView={na ? {} : { opacity: 1, x: 0 }}
          viewport={VP}
          transition={{ duration: 0.4, ease: [0.0, 0.0, 0.2, 1.0], delay: 0.08 }}
          className="font-mono tracking-[0.3em] uppercase text-text-secondary flex-shrink-0"
          style={{ fontSize: '0.65rem' }}
        >
          {label}
        </motion.span>

        {/* Expanding rule */}
        <motion.div
          initial={na ? false : { scaleX: 0, opacity: 0 }}
          whileInView={na ? {} : { scaleX: 1, opacity: 1 }}
          viewport={VP}
          transition={{ duration: 0.65, ease: [0.65, 0, 0.35, 1], delay: 0.18 }}
          className="flex-1 h-px bg-border"
          style={{ transformOrigin: 'left' }}
        />

      </div>
    </div>
  )
}
