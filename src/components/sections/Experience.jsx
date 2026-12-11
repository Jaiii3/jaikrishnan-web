import { motion } from 'framer-motion'
import { ChartNoAxesColumnIncreasing, Clock, CodeXml, Network, Smartphone, Users } from 'lucide-react'
import { easeExpo } from '../../lib/motionVariants'
import Container from '../ui/Container'
import { experience } from '../../data/experience'

const ICONS = {
  web: CodeXml,
  mobile: Smartphone,
  api: Network,
  team: Users,
  time: Clock,
  quality: ChartNoAxesColumnIncreasing,
}

const TITLE = ['Where', 'I', 'work']

// Entrance, played once when the section is well in view: heading words rise one after another,
// the company slides in, then the cards come up one by one.
const sequence = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}
const word = {
  hidden: { y: '110%', rotate: 4 },
  visible: { y: 0, rotate: 0, transition: { duration: 0.9, ease: easeExpo } },
}
const slideIn = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: easeExpo, delay: 0.2 } },
}
const points = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
}
const point = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeExpo } },
}

export default function Experience() {
  return (
    <section id="experience" data-tone="light" aria-labelledby="experience-title" className="bg-paper pb-24 pt-36 text-ink lg:pb-32 lg:pt-52">
      <Container>
        {experience.map((job) => (
          <motion.div key={job.id} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            {/* Heading on the left; the company, role and dates sit opposite it as plain text, no card. */}
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <motion.h2
                id="experience-title"
                variants={sequence}
                aria-label={TITLE.join(' ')}
                className="flex shrink-0 gap-x-[0.25em] overflow-hidden whitespace-nowrap font-display text-section font-title font-wide uppercase"
              >
                {TITLE.map((w) => (
                  <motion.span key={w} variants={word} aria-hidden="true" className="block origin-bottom-left">
                    {w}
                  </motion.span>
                ))}
              </motion.h2>

              <motion.div variants={slideIn} className="max-w-sm lg:pb-3 lg:text-right">
                <h3 className="font-display text-2xl font-title font-wide uppercase leading-none">{job.company}</h3>
                <p className="mt-4 text-sm font-medium">{job.role}</p>
                <p className="mt-1 text-sm text-ink-muted">{job.period.replace(' - ', ' – ')}</p>
              </motion.div>
            </div>

            {/* What I do there: plain icon, title and text, no card. */}
            <motion.ul
              variants={points}
              aria-label={`What I do at ${job.company}`}
              className="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3 lg:gap-y-16"
            >
              {/* Icon in a small glossy glass circle beside the title and text; it turns black on hover. */}
              {job.points.map((item) => {
                const PointIcon = ICONS[item.icon] ?? CodeXml
                return (
                  <motion.li key={item.title} variants={point} className="group flex gap-5 xl:gap-6">
                    <span
                      aria-hidden="true"
                      className="glass-light flex size-12 shrink-0 items-center justify-center rounded-full text-ink transition duration-300 group-hover:-translate-y-0.5 group-hover:bg-ink group-hover:bg-none group-hover:text-text-primary motion-reduce:transition-none"
                    >
                      <PointIcon size={20} strokeWidth={1.6} />
                    </span>
                    <div className="pt-0.5">
                      <h4 className="font-display text-base font-title font-wide uppercase leading-tight tracking-[-0.01em] lg:text-sm xl:text-base">{item.title}</h4>
                      <p className="mt-2.5 max-w-[17rem] text-[15px] leading-relaxed text-ink-muted">{item.text}</p>
                    </div>
                  </motion.li>
                )
              })}
            </motion.ul>
          </motion.div>
        ))}
      </Container>
    </section>
  )
}
