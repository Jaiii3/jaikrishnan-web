import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { easeExpo, fadeUp, staggerContainer, viewportOnce } from '../../lib/motionVariants'
import { webDropTo } from '../../lib/webDrop'
import { palette } from '../../theme/tokens'
import Container from '../ui/Container'

const STATEMENT =
  "I'm a full-stack developer and freelancer. I build complete software, from clean interfaces to the APIs and databases behind them."

// What I take on as a freelancer. Skills, education and projects have their own sections.
const SERVICES = [
  { title: 'Web apps', text: 'Responsive websites, dashboards and business tools built with React and Django.' },
  { title: 'Mobile apps', text: 'Cross-platform Android and iOS apps built with React Native and Expo.' },
  { title: 'Backend & APIs', text: 'REST APIs, databases and integrations that keep your product running smoothly.' },
]

// Words light up one by one as the paragraph scrolls through the viewport.
const SOFT_EDGE = 3

function Word({ children, progress, range, reduceMotion }) {
  const color = useTransform(progress, range, [palette.textDim, palette.text])
  return (
    <>
      <motion.span style={{ color: reduceMotion ? palette.text : color }}>{children}</motion.span>{' '}
    </>
  )
}

export default function About() {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = STATEMENT.split(' ')
  const span = words.length + SOFT_EDGE
  // Let's connect: a web spins out above the card and a spider drops on its thread down to Contact.
  const goToContact = (e) => {
    e.preventDefault()
    const from = e.currentTarget.querySelector('[data-web-start]').getBoundingClientRect()
    webDropTo({ x: from.left + from.width / 2, y: from.top + from.height / 2 })
  }

  return (
    <section id="about" data-tone="dark" aria-labelledby="about-title" className="flex flex-col justify-center bg-canvas pb-20 pt-16 text-text-primary lg:min-h-svh lg:pb-16 lg:pt-24">
      <Container>
        <h2 id="about-title" className="sr-only">
          About me
        </h2>

        <p ref={ref} className="max-w-5xl text-statement font-medium">
          {words.map((word, i) => (
            <Word
              key={`${word}-${i}`}
              progress={scrollYProgress}
              range={[i / span, (i + SOFT_EDGE) / span]}
              reduceMotion={reduceMotion}
            >
              {word}
            </Word>
          ))}
        </p>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={fadeUp}
              transition={{ duration: 0.8, ease: easeExpo }}
              className="text-base text-text-muted lg:whitespace-nowrap"
            >
              As a freelancer, I build reliable software for businesses, end to end.
            </motion.p>

            <motion.ol
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer}
              aria-label="Freelance services"
              className="mt-8 grid gap-8 sm:grid-cols-3 sm:gap-6"
            >
              {SERVICES.map((item, i) => (
                <motion.li key={item.title} variants={fadeUp} transition={{ duration: 0.7, ease: easeExpo }}>
                  <span className="text-sm tabular-nums text-text-muted" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-display text-base font-title xl:text-lg font-wide uppercase">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{item.text}</p>
                </motion.li>
              ))}
            </motion.ol>
          </div>

          {/* Freelance call to action: one compact glass row, the whole card is the link. */}
          <motion.a
            href="#contact"
            onClick={goToContact}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={viewportOnce}
            transition={{ duration: 0.5, ease: easeExpo }}
            className="glass-dark group flex w-full max-w-xs items-center justify-between gap-4 self-end rounded-2xl p-5 lg:col-span-5 lg:col-start-8 lg:justify-self-end"
          >
            <span>
              <span className="block whitespace-nowrap text-base font-medium">Have a project in mind?</span>
              <span className="mt-1 block text-sm text-text-muted">Let&apos;s connect</span>
            </span>
            <span
              data-web-start
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-text-primary text-ink"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </span>
          </motion.a>
        </div>
      </Container>

    </section>
  )
}
