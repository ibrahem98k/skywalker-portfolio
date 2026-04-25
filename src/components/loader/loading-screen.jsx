import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/use-reduced-motion'
import DecryptedText from '../react-bits/DecryptedText'

/*
  Sequence (normal):
    0ms    — name starts decrypting (IntersectionObserver fires immediately)
    0ms    — progress line begins filling (850ms duration)
   ~600ms  — decrypt finishes (13 chars × 45ms)
   1300ms  — "ACCESS GRANTED" fades in, holds, fades out (total 700ms)
   2000ms  — onComplete() fires → AnimatePresence exits this component
   2000ms  — exit fade (400ms) → fully gone at 2400ms   ← within 2.5s max

  Reduced-motion:
    350ms  — onComplete() fires, 300ms exit fade
*/

const DECRYPT_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*<>{}[]|/'

export default function LoadingScreen({ onComplete }) {
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const delay = prefersReduced ? 350 : 2000
    const id = setTimeout(onComplete, delay)
    return () => clearTimeout(id)
  }, []) // fires once on mount — delay is captured by closure

  return (
    <motion.div
      key="loading-screen"
      initial={{ opacity: 1 }}
      exit={prefersReduced
        ? { opacity: 0, transition: { duration: 0.3 } }
        : { opacity: 0, transition: { duration: 0.4, ease: [0.4, 0, 1, 1] } }
      }
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        backgroundColor: '#080808',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 0,
      }}
    >
      {/* ── Brand name decrypt ── */}
      <DecryptedText
        text="IBRAHEM KHALIL"
        animateOn={prefersReduced ? 'none' : 'view'}
        sequential
        speed={45}
        revealDirection="start"
        characters={DECRYPT_CHARS}
        className="text-text-primary"
        encryptedClassName="text-accent-gold opacity-60"
        parentClassName="font-mono tracking-[0.22em] uppercase"
        style={{ fontSize: 'clamp(1.25rem, 4vw, 2.25rem)', whiteSpace: 'nowrap' }}
      />

      {/* ── Progress line ── */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={prefersReduced ? { scaleX: 1 } : { scaleX: 1 }}
        transition={prefersReduced
          ? { duration: 0 }
          : { duration: 0.85, ease: [0.65, 0, 0.35, 1], delay: 0.05 }
        }
        style={{
          width: '220px',
          height: '1px',
          backgroundColor: '#b8a070',
          transformOrigin: 'left',
          marginTop: '16px',
        }}
      />

      {/* ── ACCESS GRANTED flash ── */}
      {!prefersReduced && (
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 0.7,
            delay: 1.3,
            times: [0, 0.12, 0.78, 1],
            ease: 'linear',
          }}
          style={{
            fontFamily: 'monospace',
            fontSize: '0.6rem',
            letterSpacing: '0.35em',
            textTransform: 'uppercase',
            color: '#b8a070',
            marginTop: '28px',
          }}
        >
          Access Granted
        </motion.span>
      )}
    </motion.div>
  )
}
