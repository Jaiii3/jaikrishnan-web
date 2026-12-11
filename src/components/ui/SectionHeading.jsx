import { motion } from 'framer-motion'
import { easeExpo, fadeUp, viewportOnce } from '../../lib/motionVariants'

const TONES = {
  dark: { line: 'border-border', muted: 'text-text-muted', dot: 'bg-text-primary', title: 'text-text-primary' },
  light: { line: 'border-ink/15', muted: 'text-ink-muted', dot: 'bg-ink', title: 'text-ink' },
}

/**
 * Editorial section opener: a hairline label row, then a large title that rises line by line.
 * `title` is an array of lines; `intro` is an optional short paragraph beside the title.
 */
export default function SectionHeading({ eyebrow, index, title, intro, tone = 'dark' }) {
  const t = TONES[tone]
  const lines = Array.isArray(title) ? title : [title]

  return (
    <div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={fadeUp}
        transition={{ duration: 0.8, ease: easeExpo }}
        className={`flex items-center justify-between border-t pt-5 text-xs font-medium uppercase tracking-widest ${t.line} ${t.muted}`}
      >
        <span className="inline-flex items-center gap-2">
          <span className={`h-1.5 w-1.5 rounded-full ${t.dot}`} aria-hidden="true" />({eyebrow})
        </span>
        {index && <span aria-hidden="true">{index}</span>}
      </motion.div>

      <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-12 lg:items-end">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          className={`font-display text-heading-xl font-title font-wide uppercase lg:col-span-8 ${t.title}`}
        >
          {lines.map((line) => (
            <span key={line} className="block overflow-hidden leading-[1.12]">
              <motion.span
                className="block"
                variants={{ hidden: { y: '110%' }, visible: { y: 0 } }}
                transition={{ duration: 0.9, ease: easeExpo }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </motion.h2>

        {intro && (
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            transition={{ duration: 0.8, ease: easeExpo, delay: 0.2 }}
            className={`max-w-sm text-sm leading-relaxed lg:col-span-4 lg:justify-self-end ${t.muted}`}
          >
            {intro}
          </motion.p>
        )}
      </div>
    </div>
  )
}
