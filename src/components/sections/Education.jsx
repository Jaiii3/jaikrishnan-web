import { motion } from 'framer-motion'
import { easeExpo, fadeUp, staggerContainer, viewportOnce } from '../../lib/motionVariants'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { education, certifications } from '../../data/education'

const pad = (n) => String(n).padStart(2, '0')

// "CGPA: 7.34/10" → { label: 'CGPA', value: '7.34', of: '/10' }
function splitScore(detail) {
  const [label, score = ''] = detail.split(':').map((s) => s.trim())
  const [value, of] = score.split('/')
  return { label, value, of: of ? `/${of}` : '' }
}

export default function Education() {
  const featured = education.find((e) => e.featured)
  const rest = education.filter((e) => !e.featured)
  const score = featured ? splitScore(featured.detail) : null

  return (
    <section id="education" data-tone="dark" className="bg-canvas py-24 text-text-primary lg:py-36">
      <Container>
        <SectionHeading
          eyebrow="Education"
          index="02"
          title={['Learning', 'Path']}
          intro="Computer Science with a Data Science focus, plus courses in full-stack, SQL and deep learning."
        />

        <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-12">
          {featured && (
            <motion.article
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={fadeUp}
              transition={{ duration: 0.8, ease: easeExpo }}
              data-tone="light"
              className="flex flex-col justify-between rounded-2xl bg-paper p-6 text-ink sm:p-10 lg:col-span-7 lg:min-h-[26rem]"
            >
              <div className="flex items-center justify-between gap-4 text-xs font-medium uppercase tracking-widest text-ink-muted">
                <span>Degree</span>
                <span>{featured.period}</span>
              </div>
              <div className="mt-12">
                <h3 className="font-display text-3xl font-title font-wide uppercase leading-tight sm:text-4xl">
                  {featured.institution}
                </h3>
                <p className="mt-3 max-w-md text-base text-ink-muted">{featured.degree}</p>
              </div>
              <p className="mt-12 flex items-baseline gap-3 border-t border-ink/15 pt-6">
                <span className="font-display text-6xl font-title font-wide leading-none">{score.value}</span>
                <span className="text-sm text-ink-muted">
                  {score.of.replace('/', '/ ')} {score.label}
                </span>
              </p>
            </motion.article>
          )}

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="flex flex-col lg:col-span-5"
          >
            {rest.map((item) => (
              <motion.li
                key={item.id}
                variants={fadeUp}
                transition={{ duration: 0.8, ease: easeExpo }}
                className="flex flex-1 flex-col justify-between gap-6 border-t border-border py-6 last:border-b"
              >
                <div className="flex items-center justify-between gap-4 text-xs font-medium uppercase tracking-widest text-text-muted">
                  <span>{item.degree}</span>
                  <span>{item.period}</span>
                </div>
                <div className="flex items-end justify-between gap-6">
                  <h3 className="max-w-xs font-display text-xl font-title font-wide uppercase leading-tight">
                    {item.institution}
                  </h3>
                  <p className="shrink-0 text-sm text-text-muted">{item.detail.replace('Percentage: ', '')}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <div className="mt-20 lg:mt-28">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl font-title font-wide uppercase">Certifications</h3>
            <span className="text-xs font-medium uppercase tracking-widest text-text-muted">
              {pad(certifications.length)} earned
            </span>
          </div>
          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="mt-8 grid border-t border-border sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3"
          >
            {certifications.map((item, i) => {
              const [provider, course] = item.split(' — ')
              return (
                <motion.li
                  key={item}
                  variants={fadeUp}
                  transition={{ duration: 0.7, ease: easeExpo }}
                  className="grid grid-cols-[2.5rem_1fr] gap-2 border-b border-border py-6"
                >
                  <span className="text-sm tabular-nums text-text-dim">{pad(i + 1)}</span>
                  <span>
                    <span className="block text-base font-medium">{course}</span>
                    <span className="mt-1 block text-sm text-text-muted">{provider}</span>
                  </span>
                </motion.li>
              )
            })}
          </motion.ul>
        </div>
      </Container>
    </section>
  )
}
