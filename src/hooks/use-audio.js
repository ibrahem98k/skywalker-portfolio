import { useEffect, useRef, useCallback, useState } from 'react'
import { FEATURE_FLAGS } from '../config/feature-flags'

const isPointerCoarse = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(pointer: coarse)').matches

const SOUNDS = {
  ambient: ['/sounds/ambient.ogg', '/sounds/ambient.mp3'],
  hover:   ['/sounds/hover.ogg',   '/sounds/hover.mp3'],
  click:   ['/sounds/click.ogg',   '/sounds/click.mp3'],
}

export function useAudio() {
  const [muted,   setMuted]   = useState(true)
  const [ready,   setReady]   = useState(false)
  const [enabled, setEnabled] = useState(FEATURE_FLAGS.soundDesign)

  const howlRef   = useRef({})
  const loadedRef = useRef(false)
  const touchOnly = useRef(isPointerCoarse())

  /* Lazy-load Howler on first toggle */
  const loadSounds = useCallback(async () => {
    if (loadedRef.current) return
    try {
      loadedRef.current = true
      const { Howl } = await import('howler')

      howlRef.current.ambient = new Howl({
        src:   SOUNDS.ambient,
        loop:  true,
        volume: 0.18,
        html5: true,
      })
      howlRef.current.hover = new Howl({ src: SOUNDS.hover, volume: 0.35, pool: 4 })
      howlRef.current.click = new Howl({ src: SOUNDS.click, volume: 0.45, pool: 2 })

      setReady(true)
    } catch {
      loadedRef.current = false
      setEnabled(false)
    }
  }, [])

  /* Ambient play/pause — driven by state, NOT inside a state setter */
  useEffect(() => {
    if (!ready) return
    const { ambient } = howlRef.current
    if (!ambient) return
    if (!muted) {
      ambient.play()
    } else {
      ambient.pause()
    }
  }, [muted, ready])

  /* Toggle: just flip muted — the effect above handles play/pause */
  const toggle = useCallback(async () => {
    await loadSounds()
    setMuted(prev => !prev)
  }, [loadSounds])

  const playHover = useCallback(() => {
    if (muted || !ready || touchOnly.current) return
    try { howlRef.current.hover?.play() } catch { /* noop */ }
  }, [muted, ready])

  const playClick = useCallback(() => {
    if (muted || !ready) return
    try { howlRef.current.click?.play() } catch { /* noop */ }
  }, [muted, ready])

  useEffect(() => {
    return () => {
      try {
        howlRef.current.ambient?.stop()
        howlRef.current.hover?.unload()
        howlRef.current.click?.unload()
      } catch { /* noop */ }
    }
  }, [])

  return { muted, ready, enabled, toggle, playHover, playClick }
}
