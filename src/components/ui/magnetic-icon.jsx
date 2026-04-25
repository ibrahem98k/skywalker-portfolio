import { motion } from 'framer-motion'
import { useMagnetic } from '../../hooks/use-magnetic'
import { useAudioContext } from '../../context/audio-context'

export default function MagneticIcon({ children, strength = 0.4, maxDistance = 70, ...props }) {
  const { ref, x, y } = useMagnetic({ strength, maxDistance, stiffness: 200, damping: 18 })
  const audio = useAudioContext()

  return (
    <motion.div
      ref={ref}
      style={{ display: 'inline-flex', x, y }}
      onMouseEnter={() => audio?.playHover()}
      {...props}
    >
      {children}
    </motion.div>
  )
}
