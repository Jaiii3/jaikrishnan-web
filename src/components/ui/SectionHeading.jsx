import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../../lib/motionVariants'

export default function SectionHeading({ eyebrow, title, align = 'left' }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
      transition={{ duration: 0.5 }}
      className={align === 'center' ? 'text-center' : 'text-left'}
    >
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent-indigo">
        {eyebrow}
      </span>
      <h2 className="mt-2 font-display text-3xl font-bold text-text-primary sm:text-4xl">{title}</h2>
    </motion.div>
  )
}
