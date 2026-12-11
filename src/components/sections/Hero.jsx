import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { easeExpo } from '../../lib/motionVariants'
import { useIsDesktop } from '../../lib/useIsDesktop'
import Button from '../ui/Button'
import { experience } from '../../data/experience'
import profileCutout from '../../assets/profile-cutout.webp'
import resumeFile from '../../assets/resume.pdf'

const TITLE_LINES = ['Frontend', 'Developer']
const NAME = 'Jaikrishnan'
// Current company, straight from the experience data so it stays in sync.
const job = experience.find((item) => item.current) ?? experience[0]
// The portrait is mostly in by TITLE_DELAY, so the title has someone to pass behind.
const TITLE_DELAY = 0.5
const TITLE_SLIDE = 1.8
// Gentle start and finish, steady glide in between, so the pass behind the head is visible.
const TITLE_EASE = [0.65, 0, 0.25, 1]

const rise = (index) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: easeExpo, delay: 0.5 + index * 0.055 },
})

export default function Hero() {
  const reduceMotion = useReducedMotion()
  const isDesktop = useIsDesktop()
  const { scrollY } = useScroll()
  const photoY = useTransform(scrollY, [0, 1000], [0, 120])
  const parallax = isDesktop && !reduceMotion

  return (
    <section id="home" data-tone="light" className="relative overflow-hidden bg-paper text-ink">
      <div className="mx-auto grid max-w-editorial grid-cols-1 gap-y-10 px-4 pb-10 pt-28 sm:px-8 lg:min-h-svh lg:grid-cols-12 lg:grid-rows-hero lg:gap-x-6 lg:px-14 lg:pb-14 lg:pt-36">
        {/* Layers: grey background, then this title, then the cut-out portrait — so the words slide behind the head. */}
        <div className="relative lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:-ml-6 lg:self-start">
          <h1 className="relative z-0 whitespace-nowrap font-display text-display font-title font-wide uppercase tracking-[-0.04em]">
            {/* Poppins' glyph box needs 1.15 line height; lines are then pulled back to the 0.86 rhythm. */}
            {TITLE_LINES.map((line, i) => (
              <motion.span
                key={line}
                className={`block leading-[1.15] ${i > 0 ? '-mt-[0.29em]' : ''}`}
                initial={{ x: '100vw' }}
                animate={{ x: 0 }}
                transition={{ duration: TITLE_SLIDE, ease: TITLE_EASE, delay: TITLE_DELAY + i * 0.12 }}
              >
                {line}
              </motion.span>
            ))}
          </h1>
        </div>

        {/* Name: rises letter by letter, then a hairline draws in under it. */}
        <div className="relative z-10 font-poppins lg:col-span-3 lg:col-start-10 lg:row-start-3 lg:self-end lg:text-right">
          <motion.p {...rise(3)} className="text-sm text-ink-muted">
            Hello, I&apos;m
          </motion.p>
          <p className="mt-1 text-4xl font-semibold tracking-[-0.03em] lg:text-[1.9rem] xl:text-[2.6rem]">
            <span className="sr-only">{NAME}</span>
            <span className="block overflow-hidden whitespace-nowrap pb-1 leading-[1.05]" aria-hidden="true">
              {NAME.split('').map((letter, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease: easeExpo, delay: 0.7 + i * 0.035 }}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          </p>
          <motion.span
            aria-hidden="true"
            className="mt-2 block h-px origin-left bg-ink/30 lg:origin-right"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, ease: easeExpo, delay: 1.1 }}
          />
          <motion.p {...rise(9)} className="mt-3 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.18em] text-ink-muted lg:tracking-[0.06em] xl:tracking-[0.16em]">
            Leading frontend at <span className="text-ink">{job.company}</span>
          </motion.p>
        </div>

        <motion.div {...rise(0)} className="relative z-10 max-w-sm lg:col-span-4 lg:col-start-1 lg:row-start-3 lg:self-end">
          <p className="text-[17px] font-light leading-[1.65] tracking-[-0.01em] text-ink/80">
            I build fast, responsive web and mobile apps that are easy to use and easy to maintain, working mainly in
            React, React Native and TypeScript, from the first component to the last pixel.
          </p>
          <Button href={resumeFile} download="Jaikrishnan_Resume.pdf" variant="ink" className="gloss-ink mt-9 hover:brightness-125">
            Download resume
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </motion.div>

        <motion.div
          style={parallax ? { y: photoY } : undefined}
          className="relative z-0 aspect-portrait overflow-hidden rounded-2xl bg-paper-deep lg:left-12 lg:col-start-4 lg:col-end-10 lg:row-start-1 lg:row-end-4 lg:-mb-14 lg:-mt-36 lg:aspect-auto lg:overflow-visible lg:rounded-none lg:bg-transparent"
        >
          {/* Background removed, so only the person covers the title as it passes. */}
          <motion.img
            src={profileCutout}
            alt="Portrait of Jaikrishnan"
            initial={{ opacity: 0, y: 40, scale: 1.04 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.3, ease: easeExpo, delay: 0.1 }}
            className="h-full w-full object-cover object-top contrast-110 grayscale"
          />
        </motion.div>
      </div>
    </section>
  )
}
