import { motion } from 'framer-motion'

export default function Card({ children, className = '', glow = false, hoverLift = true }) {
  return (
    <motion.div
      whileHover={hoverLift ? { y: -8 } : undefined}
      transition={{ duration: 0.25 }}
      className={`relative rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur-xl transition-shadow duration-300 hover:shadow-[0_0_40px_-10px_rgba(124,139,255,0.35)] ${className}`}
    >
      {glow && (
        <div className="absolute -inset-px -z-10 rounded-2xl bg-accent-gradient opacity-20 blur-xl" aria-hidden="true" />
      )}
      {children}
    </motion.div>
  )
}
