import { lazy, Suspense, useState, useEffect } from 'react'
import { FEATURE_FLAGS } from '../config/feature-flags'
import { useReducedMotion } from '../hooks/use-reduced-motion'
import CSSFallback from './webgl/CSSFallback'

/* Lazily loaded — zero bytes on initial render */
const WebGLScene = lazy(() => import('./webgl/WebGLScene'))

function detectWebGL() {
  try {
    /* Desktop with fine pointer + capable CPU required */
    if (!window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches) return false
    if ((navigator.hardwareConcurrency ?? 4) < 4) return false

    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    return !!gl
  } catch {
    return false
  }
}

export default function GlobalBackground() {
  const prefersReduced = useReducedMotion()
  const [useWebGL, setUseWebGL] = useState(false)

  useEffect(() => {
    if (FEATURE_FLAGS.webglPolish && !prefersReduced) {
      setUseWebGL(detectWebGL())
    }
  }, [prefersReduced])

  /* CSS fallback always ready */
  if (!FEATURE_FLAGS.webglPolish || prefersReduced || !useWebGL) {
    return <CSSFallback animate={!prefersReduced && FEATURE_FLAGS.webglPolish} />
  }

  return (
    <Suspense fallback={<CSSFallback animate />}>
      <WebGLScene />
    </Suspense>
  )
}
