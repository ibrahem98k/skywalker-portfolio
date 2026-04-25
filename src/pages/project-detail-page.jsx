import { useParams, Navigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/use-reduced-motion'
import { useSectionReveal } from '../hooks/use-section-reveal'
import MagneticButton from '../components/ui/magnetic-button'
import { PROJECTS } from '../data/constants'

/* ── Gradient palette (matches project-card) ──────────────────────── */
const GRADIENTS = {
  red:  'radial-gradient(ellipse at 35% 45%, rgba(107,32,32,0.55) 0%, transparent 65%)',
  gold: 'radial-gradient(ellipse at 65% 40%, rgba(184,160,112,0.36) 0%, transparent 65%)',
}
const DOT_GRID = 'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)'

/* ── External link icon ───────────────────────────────────────────── */
function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

/* ── Content blocks using section reveal ──────────────────────────── */
function RevealBlock({ children, threshold = 0.2 }) {
  const { ref, isRevealed, shouldAnimate } = useSectionReveal(threshold)
  return (
    <motion.div
      ref={ref}
      initial={shouldAnimate ? { opacity: 0, y: 28 } : false}
      animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.75, ease: [0.0, 0.0, 0.2, 1.0] }}
    >
      {children}
    </motion.div>
  )
}

/* ── Next project teaser ──────────────────────────────────────────── */
function NextProject({ current }) {
  const idx  = PROJECTS.findIndex(p => p.id === current)
  const next = PROJECTS[(idx + 1) % PROJECTS.length]
  return (
    <RevealBlock>
      <div className="border-t border-border pt-16 mt-16">
        <span className="block font-mono tracking-[0.3em] uppercase text-text-secondary mb-4"
          style={{ fontSize: '0.65rem' }}>
          Next Project
        </span>
        <Link
          to={next.href}
          className="group flex items-center justify-between gap-6"
          aria-label={`Next project: ${next.title}`}
        >
          <div>
            <span className="block font-mono text-text-secondary mb-1" style={{ fontSize: '0.65rem' }}>
              {next.number}
            </span>
            <span className="font-serif text-text-secondary group-hover:text-text-primary transition-colors duration-200 leading-none"
              style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', letterSpacing: '-0.02em' }}>
              {next.title}
            </span>
          </div>
          <span aria-hidden="true"
            className="flex-shrink-0 font-mono text-text-secondary group-hover:text-text-primary group-hover:translate-x-3 transition-[color,transform] duration-200"
            style={{ fontSize: '1.25rem' }}>
            →
          </span>
        </Link>
      </div>
    </RevealBlock>
  )
}

/* ── Main page ────────────────────────────────────────────────────── */
export default function ProjectDetailPage() {
  const { id }          = useParams()
  const prefersReduced  = useReducedMotion()
  const project         = PROJECTS.find(p => p.id === id)

  if (!project) return <Navigate to="/404" replace />

  const {
    number, title, subtitle, role, year, image, accent,
    tags, fullDescription, features, liveUrl, githubUrl,
  } = project

  const gradient = GRADIENTS[accent] ?? GRADIENTS.red
  const na       = prefersReduced

  /* Hero entrance timings */
  const t = (ms) => na ? undefined : { duration: 0.75, ease: [0.0, 0.0, 0.2, 1.0], delay: ms / 1000 }

  return (
    <main className="min-h-screen px-6 pt-32 pb-32">
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>

        {/* ── Back navigation ───────────────────────────── */}
        <motion.div
          initial={na ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={na ? undefined : { duration: 0.5, delay: 0.1 }}
          className="mb-16"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-3 font-mono tracking-widest uppercase text-text-secondary hover:text-text-primary transition-colors duration-200 group"
            style={{ fontSize: '0.65rem' }}
          >
            <span aria-hidden="true"
              className="block h-px w-4 bg-current transition-[width] duration-200 ease-out group-hover:w-8" />
            Back to Work
          </Link>
        </motion.div>

        {/* ── Hero block ────────────────────────────────── */}
        <header className="mb-14">

          {/* Eyebrow: number + subtitle */}
          <motion.div
            initial={na ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t(0)}
            className="flex items-center gap-4 mb-6"
          >
            <span className="font-mono text-accent-gold" style={{ fontSize: '0.65rem' }}>
              {number}
            </span>
            <span className="w-8 h-px bg-border" aria-hidden="true" />
            <span className="font-mono tracking-[0.25em] uppercase text-text-secondary"
              style={{ fontSize: '0.65rem' }}>
              {subtitle}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={na ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t(150)}
            className="font-serif text-text-primary leading-none mb-8"
            style={{ fontSize: 'clamp(2.75rem, 7vw, 5.5rem)', letterSpacing: '-0.02em' }}
          >
            {title}
          </motion.h1>

          {/* Meta: role · year */}
          <motion.div
            initial={na ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t(300)}
            className="flex items-center gap-3 font-mono text-text-secondary"
            style={{ fontSize: '0.7rem' }}
          >
            <span className="tracking-widest uppercase">{role}</span>
            <span aria-hidden="true" className="text-border">·</span>
            <span>{year}</span>
          </motion.div>
        </header>

        {/* ── Hero image ────────────────────────────────── */}
        <motion.div
          initial={na ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={na ? undefined : { duration: 1.0, ease: [0.0, 0.0, 0.2, 1.0], delay: 0.5 }}
          className="mb-16 overflow-hidden"
          style={{ borderRadius: '2px' }}
        >
          {image ? (
            <img
              src={image}
              alt={`${title} preview`}
              width={720}
              height={405}
              loading="lazy"
              decoding="async"
              className="w-full object-cover"
              style={{ aspectRatio: '16/9', display: 'block' }}
              onError={(e) => { e.currentTarget.style.display = 'none' }}
            />
          ) : (
            /* Styled gradient placeholder matching project-card */
            <div
              style={{
                aspectRatio: '16/9',
                backgroundColor: '#0a0a0a',
                backgroundImage: `${gradient}, ${DOT_GRID}`,
                backgroundSize: 'auto, 28px 28px',
                position: 'relative',
              }}
            >
              <span
                aria-hidden="true"
                className="absolute top-6 left-6 font-mono tracking-widest text-text-secondary"
                style={{ fontSize: '0.65rem' }}
              >
                {number}
              </span>
              <span
                aria-hidden="true"
                className="absolute bottom-6 right-6 font-mono tracking-widest text-text-secondary"
                style={{ fontSize: '0.65rem' }}
              >
                {title}
              </span>
            </div>
          )}
        </motion.div>

        {/* ── Tech stack ────────────────────────────────── */}
        <RevealBlock>
          <div className="mb-14">
            <span className="block font-mono tracking-[0.3em] uppercase text-text-secondary mb-5"
              style={{ fontSize: '0.65rem' }}>
              Stack
            </span>
            <div className="flex flex-wrap gap-2">
              {tags.map(tag => (
                <span
                  key={tag}
                  className="font-mono tracking-widest uppercase text-text-secondary border border-border px-3 py-1.5"
                  style={{ fontSize: '0.6rem', borderRadius: '2px' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </RevealBlock>

        {/* ── Divider ───────────────────────────────────── */}
        <RevealBlock>
          <div className="h-px bg-border mb-14" aria-hidden="true" />
        </RevealBlock>

        {/* ── Full description ──────────────────────────── */}
        {fullDescription && (
          <RevealBlock>
            <div className="mb-14">
              <span className="block font-mono tracking-[0.3em] uppercase text-text-secondary mb-6"
                style={{ fontSize: '0.65rem' }}>
                Overview
              </span>
              <p className="text-text-secondary leading-relaxed"
                style={{ fontSize: 'clamp(1rem, 1.5vw, 1.125rem)', lineHeight: 1.85 }}>
                {fullDescription}
              </p>
            </div>
          </RevealBlock>
        )}

        {/* ── Features list ─────────────────────────────── */}
        {features?.length > 0 && (
          <RevealBlock>
            <div className="mb-16">
              <span className="block font-mono tracking-[0.3em] uppercase text-text-secondary mb-6"
                style={{ fontSize: '0.65rem' }}>
                Key Features
              </span>
              <ul className="space-y-4" role="list">
                {features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span aria-hidden="true"
                      className="flex-shrink-0 mt-2 w-1 h-1 rounded-full bg-accent-gold" />
                    <span className="text-text-secondary leading-relaxed"
                      style={{ fontSize: 'clamp(0.875rem, 1.25vw, 1rem)', lineHeight: 1.7 }}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealBlock>
        )}

        {/* ── CTA row ───────────────────────────────────── */}
        {(liveUrl || githubUrl) && (
          <RevealBlock>
            <div className="flex flex-wrap items-center gap-4 mb-0">

              {liveUrl && (
                <MagneticButton strength={0.35} maxDistance={90}>
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View live demo of ${title}`}
                    className={[
                      'inline-flex items-center gap-3 px-7 py-3.5',
                      'bg-accent-gold text-background',
                      'font-mono tracking-widest uppercase',
                      'hover:opacity-90 transition-opacity duration-200',
                      'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-gold',
                      'rounded-sm',
                    ].join(' ')}
                    style={{ fontSize: '0.65rem' }}
                  >
                    Live Demo
                    <ExternalIcon />
                  </a>
                </MagneticButton>
              )}

              {githubUrl && (
                <MagneticButton strength={0.35} maxDistance={90}>
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${title} source on GitHub`}
                    className={[
                      'inline-flex items-center gap-3 px-7 py-3.5',
                      'border border-border',
                      'font-mono tracking-widest uppercase text-text-secondary',
                      'hover:text-text-primary hover:border-text-primary',
                      'transition-[color,border-color] duration-200',
                      'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-gold',
                      'rounded-sm',
                    ].join(' ')}
                    style={{ fontSize: '0.65rem' }}
                  >
                    <GitHubIcon />
                    GitHub
                  </a>
                </MagneticButton>
              )}

            </div>
          </RevealBlock>
        )}

        {/* ── Next project ──────────────────────────────── */}
        <NextProject current={id} />

      </div>
    </main>
  )
}
