import { motion } from 'framer-motion'
import { easeExpo } from '../../lib/motionVariants'

export default function Card({ children, className = '', featured = false, hoverLift = true }) {
  return (
    <motion.div
      whileHover={hoverLift ? { y: -6 } : undefined}
      transition={{ duration: 0.3, ease: easeExpo }}
      className={`h-full rounded-2xl border bg-surface p-6 transition-colors duration-300 ${
        featured ? 'border-border-strong' : 'border-border hover:border-border-strong'
      } ${className}`}
    >
      {children}
    </motion.div>
  )
}
