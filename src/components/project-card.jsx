import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useReducedMotion } from '../hooks/use-reduced-motion'

const GRADIENTS = {
  red:  'radial-gradient(ellipse at 35% 45%, rgba(107,32,32,0.50) 0%, transparent 65%)',
  gold: 'radial-gradient(ellipse at 65% 40%, rgba(184,160,112,0.32) 0%, transparent 65%)',
}

const DOT_GRID = 'radial-gradient(rgba(255,255,255,0.028) 1px, transparent 1px)'

export default function ProjectCard({ project }) {
  const prefersReduced = useReducedMotion()
  const { number, title, subtitle, description, tags, href, accent } = project
  const gradient = GRADIENTS[accent] ?? GRADIENTS.red

  return (
    <motion.article
      whileHover={prefersReduced ? {} : { y: -8, boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      data-cursor="project-card"
      className="group relative flex flex-col bg-surface border border-border transition-[border-color] duration-300 hover:border-[#2f2f2f]"
      style={{ borderRadius: '2px', boxShadow: '0 4px 20px rgba(0,0,0,0.25)' }}
    >
      <Link
        to={href}
        className="flex flex-col h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-gold rounded-sm"
        style={{ borderRadius: '2px' }}
      >

        {/* ── Image / placeholder area ── */}
        <div className="relative overflow-hidden flex-shrink-0" style={{ height: '260px' }}>

          {project.image ? (
            <img
              src={project.image}
              alt={`${title} preview`}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              onError={(e) => { e.currentTarget.style.display = 'none' }}
            />
          ) : (
            <>
              {/* Base background + dot grid */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundColor: '#0a0a0a',
                  backgroundImage: `${gradient}, ${DOT_GRID}`,
                  backgroundSize:  'auto, 28px 28px',
                }}
              />

              {/* Slow-scale layer on hover */}
              <div
                className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ backgroundImage: gradient, opacity: 0.45 }}
              />
            </>
          )}

          {/* Project number */}
          <span
            aria-hidden="true"
            className="absolute top-5 left-5 font-mono tracking-widest text-text-secondary z-10"
            style={{ fontSize: '0.65rem' }}
          >
            {number}
          </span>

          {/* Tag overlay — slides up on hover */}
          <div
            className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 p-5 z-10
                       translate-y-2 opacity-0
                       group-hover:translate-y-0 group-hover:opacity-100
                       transition-[opacity,transform] duration-500 ease-out"
            style={{ background: 'linear-gradient(to top, rgba(17,17,17,0.97) 0%, transparent 100%)' }}
          >
            {tags.map(tag => (
              <span
                key={tag}
                className="font-mono tracking-widest uppercase text-text-secondary border border-border px-2.5 py-1"
                style={{ fontSize: '0.6rem' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* ── Content ── */}
        <div className="flex flex-col flex-1 p-6 border-t border-border">

          <h3
            className="font-serif text-text-primary leading-tight mb-1"
            style={{ fontSize: 'clamp(1.25rem, 2vw, 1.625rem)' }}
          >
            {title}
          </h3>

          <p
            className="font-mono tracking-widest uppercase text-text-secondary mb-4"
            style={{ fontSize: '0.65rem' }}
          >
            {subtitle}
          </p>

          <p className="text-body text-text-secondary leading-relaxed mb-6 flex-1">
            {description}
          </p>

          {/* CTA — mirrors Hero button style */}
          <div
            className="flex items-center gap-3 font-mono tracking-widest uppercase text-text-secondary group-hover:text-text-primary transition-colors duration-200"
            style={{ fontSize: '0.7rem' }}
          >
            View Project
            <span className="block h-px w-4 bg-current transition-[width] duration-200 ease-out group-hover:w-8" />
          </div>

        </div>
      </Link>
    </motion.article>
  )
}
