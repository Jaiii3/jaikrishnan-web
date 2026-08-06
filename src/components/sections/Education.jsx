import { motion } from 'framer-motion'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/motionVariants'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import { education } from '../../data/education'

export default function Education() {
  const featured = education.find((e) => e.featured)
  const rest = education.filter((e) => !e.featured)

  return (
    <section id="education" className="py-24">
      <Container>
        <SectionHeading eyebrow="02 / Education" title="Education" />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {featured && (
            <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
              <Card glow className="h-full">
                <Badge className="mb-4">{featured.period}</Badge>
                <h3 className="font-display text-xl font-semibold text-text-primary">{featured.institution}</h3>
                <p className="mt-2 text-text-muted">{featured.degree}</p>
                <p className="mt-4 font-mono text-sm text-accent-indigo">{featured.detail}</p>
              </Card>
            </motion.div>
          )}
          <div className="flex flex-col gap-6">
            {rest.map((item) => (
              <motion.div key={item.id} variants={fadeUp} transition={{ duration: 0.5 }}>
                <Card>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-text-primary">{item.institution}</h3>
                      <p className="mt-1 text-sm text-text-muted">{item.degree}</p>
                    </div>
                    <Badge>{item.period}</Badge>
                  </div>
                  <p className="mt-3 font-mono text-sm text-accent-indigo">{item.detail}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
