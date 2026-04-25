import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/use-reduced-motion'
import { useSectionReveal } from '../hooks/use-section-reveal'
import MagneticIcon from '../components/ui/magnetic-icon'
import { CONTACT } from '../data/constants'

function GitHubIcon() {
  return (
    <svg
      width="20" height="20" viewBox="0 0 24 24"
      fill="currentColor" aria-hidden="true"
    >
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg
      width="20" height="20" viewBox="0 0 24 24"
      fill="currentColor" aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

const SOCIALS = [
  { label: 'GitHub',   href: CONTACT.github,   Icon: GitHubIcon   },
  { label: 'LinkedIn', href: CONTACT.linkedin,  Icon: LinkedInIcon },
]

export default function Contact() {
  const prefersReduced = useReducedMotion()
  const { ref, isRevealed, shouldAnimate, getStaggerDelay } = useSectionReveal(0.3)
  const na       = !shouldAnimate
  const revealed = isRevealed

  return (
    <section
      id="contact"
      ref={ref}
      aria-label="Contact"
      className="relative pt-32 md:pt-40 pb-40 md:pb-56 px-6"
    >
      <div className="max-w-5xl mx-auto">

        {/* index 0 — label */}
        <motion.span
          initial={na ? false : { opacity: 0 }}
          animate={revealed ? { opacity: 1 } : { opacity: 0 }}
          transition={na ? undefined : { duration: 0.6, delay: getStaggerDelay(0) / 1000 }}
          className="block font-mono tracking-[0.3em] uppercase text-text-secondary mb-6"
          style={{ fontSize: '0.75rem' }}
        >
          Contact
        </motion.span>

        {/* index 1 — large heading */}
        <motion.h2
          initial={na ? false : { opacity: 0, y: 30 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={na ? undefined : { duration: 0.85, ease: [0.0, 0.0, 0.2, 1.0], delay: getStaggerDelay(1) / 1000 }}
          className="font-serif text-text-primary leading-none mb-12"
          style={{ fontSize: 'clamp(3rem, 7vw, 7rem)', letterSpacing: '-0.03em' }}
        >
          Get in Touch.
        </motion.h2>

        {/* index 2 — divider */}
        <motion.div
          aria-hidden="true"
          initial={na ? false : { scaleX: 0, opacity: 0 }}
          animate={revealed ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          transition={na ? undefined : { duration: 0.7, ease: [0.65, 0, 0.35, 1], delay: getStaggerDelay(2) / 1000 }}
          className="h-px bg-border mb-12"
          style={{ transformOrigin: 'left' }}
        />

        {/* index 3 — email */}
        <motion.a
          href={`mailto:${CONTACT.email}`}
          initial={na ? false : { opacity: 0, y: 20 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={na ? undefined : { duration: 0.75, ease: [0.0, 0.0, 0.2, 1.0], delay: getStaggerDelay(3) / 1000 }}
          className="group inline-flex items-center gap-5 font-serif text-text-primary hover:text-accent-gold transition-colors duration-200 break-all"
          style={{ fontSize: 'clamp(1.1rem, 2.5vw, 2rem)' }}
        >
          {CONTACT.email}
          <span
            aria-hidden="true"
            className="flex-shrink-0 block h-px w-6 bg-current transition-[width] duration-200 ease-out group-hover:w-12"
          />
        </motion.a>

        {/* index 4 — social links */}
        <motion.div
          initial={na ? false : { opacity: 0, y: 16 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={na ? undefined : { duration: 0.7, ease: [0.0, 0.0, 0.2, 1.0], delay: getStaggerDelay(4) / 1000 }}
          className="flex items-center gap-8 mt-14"
        >
          {SOCIALS.map(({ label, href, Icon }) => (
            <MagneticIcon key={label} strength={0.5} maxDistance={60}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} profile`}
                className="flex items-center gap-3 text-text-secondary hover:text-text-primary transition-colors duration-200 group"
              >
                <Icon />
                <span
                  className="font-mono tracking-widest uppercase"
                  style={{ fontSize: '0.7rem' }}
                >
                  {label}
                </span>
                <span
                  aria-hidden="true"
                  className="block h-px w-0 bg-current transition-[width] duration-200 ease-out group-hover:w-4"
                />
              </a>
            </MagneticIcon>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
