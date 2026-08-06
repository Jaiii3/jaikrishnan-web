import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/motionVariants'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Card from '../ui/Card'
import { skills } from '../../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <Container>
        <SectionHeading eyebrow="03 / Skills" title="My Skills" />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skills.map((skill) => {
            const Icon = Icons[skill.icon]
            return (
              <motion.div key={skill.id} variants={fadeUp} transition={{ duration: 0.5 }}>
                <Card className="h-full">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-gradient">
                      <Icon size={18} className="text-base" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-text-primary">{skill.name}</h3>
                      <span className="font-mono text-xs text-text-muted">{skill.level}%</span>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-text-muted">{skill.blurb}</p>
                  <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-border">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={viewportOnce}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full rounded-full bg-accent-gradient"
                    />
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </Container>
    </section>
  )
}
