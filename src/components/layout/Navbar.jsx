import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useReducedMotion } from '../../hooks/use-reduced-motion'
import MagneticButton from '../ui/magnetic-button'
import { NAV_LINKS } from '../../data/constants'

const mobileMenuVariants = {
  closed: {
    opacity: 0,
    y: -12,
    transition: { duration: 0.25, ease: [0.4, 0.0, 1.0, 1.0] },
  },
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.0, 0.0, 0.2, 1.0] },
  },
}

export default function Navbar() {
  const [visible,  setVisible]  = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const lastScrollY  = useRef(0)
  const menuRef      = useRef(null)
  const prefersReduced = useReducedMotion()
  const location     = useLocation()

  /* ── Scroll direction detection ───────────────────────────────── */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY

      setScrolled(y > 20)

      // Always visible when near the top
      if (y < 80) {
        setVisible(true)
        lastScrollY.current = y
        return
      }

      const delta = y - lastScrollY.current
      if (Math.abs(delta) < 8) return       // ignore micro-scroll noise

      setVisible(delta < 0)                 // show on scroll-up
      lastScrollY.current = y
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── Close menu on route change ───────────────────────────────── */
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  /* ── Focus trap + Escape key ──────────────────────────────────── */
  useEffect(() => {
    if (!menuOpen || !menuRef.current) return

    const focusable = menuRef.current.querySelectorAll(
      'a[href], button:not([disabled])'
    )
    const first = focusable[0]
    const last  = focusable[focusable.length - 1]

    const trap = (e) => {
      if (e.key === 'Escape') { setMenuOpen(false); return }
      if (e.key !== 'Tab') return
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last?.focus() }
      } else {
        if (document.activeElement === last)  { e.preventDefault(); first?.focus() }
      }
    }

    document.addEventListener('keydown', trap)
    first?.focus()
    return () => document.removeEventListener('keydown', trap)
  }, [menuOpen])

  /* ── Lock body scroll when mobile menu is open ────────────────── */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const isProjectsActive = location.pathname.startsWith('/projects')

  return (
    <>
      {/* ── Header bar ─────────────────────────────────────────── */}
      <motion.header
        aria-label="Site navigation"
        className={[
          'fixed top-0 left-0 right-0 z-50',
          'border-b transition-colors duration-300',
          scrolled
            ? 'bg-background/80 backdrop-blur-md border-border'
            : 'bg-transparent border-transparent',
        ].join(' ')}
        style={scrolled ? { boxShadow: '0 1px 40px rgba(0,0,0,0.6)' } : undefined}
        animate={{ y: visible ? 0 : '-100%' }}
        transition={
          prefersReduced
            ? { duration: 0 }
            : { duration: 0.4, ease: [0.25, 0.1, 0.25, 1.0] }
        }
      >
        <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* Logo */}
          <MagneticButton strength={0.25} maxDistance={80}>
            <Link
              to="/"
              aria-label="skywalker — return to home"
              className="font-serif text-xl tracking-[0.2em] text-text-primary uppercase hover:text-accent-gold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-gold rounded-sm"
            >
              skywalker
            </Link>
          </MagneticButton>

          {/* Desktop links */}
          <ul
            className="hidden md:flex items-center gap-10 list-none"
            role="list"
          >
            {NAV_LINKS.map(({ label, href }) => {
              const active = label === 'Projects' && isProjectsActive
              return (
                <li key={label}>
                  <Link
                    to={href}
                    aria-current={active ? 'page' : undefined}
                    className={[
                      'relative text-caption tracking-widest uppercase',
                      'transition-colors duration-200',
                      'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-gold rounded-sm',
                      'after:absolute after:left-0 after:-bottom-0.5 after:h-px after:bg-text-primary',
                      'after:transition-all after:duration-300 after:ease-out',
                      active
                        ? 'text-text-primary after:w-full'
                        : 'text-text-secondary hover:text-text-primary after:w-0 hover:after:w-full',
                    ].join(' ')}
                  >
                    {label}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Hamburger button (mobile only) */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-[6px] opacity-70 hover:opacity-100 transition-opacity duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-gold rounded-sm"
          >
            {/* Top bar */}
            <motion.span
              className="block h-px w-6 bg-text-primary origin-center"
              animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={prefersReduced ? { duration: 0 } : { duration: 0.25 }}
            />
            {/* Middle bar */}
            <motion.span
              className="block h-px w-6 bg-text-primary"
              animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={prefersReduced ? { duration: 0 } : { duration: 0.2 }}
            />
            {/* Bottom bar */}
            <motion.span
              className="block h-px w-6 bg-text-primary origin-center"
              animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={prefersReduced ? { duration: 0 } : { duration: 0.25 }}
            />
          </button>

        </nav>
      </motion.header>

      {/* ── Mobile menu overlay ─────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-md flex flex-col pt-24 pb-12 px-6 md:hidden"
            variants={prefersReduced ? undefined : mobileMenuVariants}
            initial={prefersReduced ? false : 'closed'}
            animate={prefersReduced ? {} : 'open'}
            exit={prefersReduced ? {} : 'closed'}
          >
            <ul className="flex flex-col gap-8 list-none" role="list">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    to={href}
                    onClick={() => setMenuOpen(false)}
                    className="block font-serif text-headline text-text-secondary hover:text-text-primary transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-gold rounded-sm"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="mt-auto self-start text-caption text-text-secondary tracking-widest uppercase hover:text-text-primary transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-gold rounded-sm"
            >
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
