import { motion } from 'framer-motion'
import { useMagnetic } from '../../hooks/use-magnetic'
import { useAudioContext } from '../../context/audio-context'
import { useReducedMotion } from '../../hooks/use-reduced-motion'

export default function MagneticButton({ children, className, style, strength = 0.3, maxDistance = 100, ...props }) {
  const { ref, x, y } = useMagnetic({ strength, maxDistance })
  const audio = useAudioContext()
  const prefersReduced = useReducedMotion()

  return (
    <motion.div
      ref={ref}
      style={{ display: 'inline-block', x, y }}
      whileTap={prefersReduced ? {} : { scale: 0.97 }}
      onMouseEnter={() => audio?.playHover()}
      onClick={() => audio?.playClick()}
      {...props}
    >
      <div className={className} style={style}>
        {children}
      </div>
    </motion.div>
  )
}
