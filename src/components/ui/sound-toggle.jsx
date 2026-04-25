import { motion, AnimatePresence } from 'framer-motion'
import { useAudioContext } from '../../context/audio-context'
import { useReducedMotion } from '../../hooks/use-reduced-motion'

function SpeakerOn() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  )
}

function SpeakerOff() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  )
}

export default function SoundToggle() {
  const audio = useAudioContext()
  const prefersReduced = useReducedMotion()

  if (!audio || !audio.enabled) return null

  return (
    <motion.button
      onClick={audio.toggle}
      aria-label={audio.muted ? 'Unmute ambient sound' : 'Mute ambient sound'}
      aria-pressed={!audio.muted}
      initial={prefersReduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      whileTap={prefersReduced ? {} : { scale: 0.88 }}
      transition={prefersReduced ? { duration: 0 } : { duration: 0.6, delay: 0.5 }}
      className="fixed bottom-10 right-8 z-[9996] w-8 h-8 flex items-center justify-center rounded-sm border transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-gold"
      style={{
        borderColor: audio.muted ? 'rgba(255,255,255,0.12)' : 'rgba(184,160,112,0.5)',
        color:       audio.muted ? 'rgba(255,255,255,0.3)'  : '#b8a070',
        background:  'rgba(10,10,10,0.7)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {audio.muted ? (
          <motion.span
            key="off"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? {} : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
          >
            <SpeakerOff />
          </motion.span>
        ) : (
          <motion.span
            key="on"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? {} : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
          >
            <SpeakerOn />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}
