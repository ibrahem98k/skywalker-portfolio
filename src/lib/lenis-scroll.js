/* Thin module that stores the active Lenis instance so any component
   can call scrollTo without prop-drilling or a full context. */

let _lenis = null

export function registerLenis(lenis)   { _lenis = lenis }
export function unregisterLenis()      { _lenis = null  }

export function lenisScrollTo(target, opts = {}) {
  if (_lenis) {
    _lenis.scrollTo(target, { duration: 1.2, ...opts })
  } else {
    /* Fallback when Lenis isn't running (reduced-motion, SSR, etc.) */
    const el = typeof target === 'string' ? document.querySelector(target) : target
    el?.scrollIntoView({ behavior: 'smooth' })
  }
}

export function lenisScrollTop() {
  if (_lenis) {
    _lenis.scrollTo(0, { immediate: true })
  } else {
    window.scrollTo(0, 0)
  }
}
