import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '../../lib/motionVariants'
import Container from '../ui/Container'
import Button from '../ui/Button'
import profilePhoto from '../../assets/profile.jpg'
import resumeFile from '../../assets/resume.pdf'

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute -right-40 top-1/4 h-[28rem] w-[28rem] rounded-full bg-accent-gradient opacity-20 blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <Container>
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.span
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="font-mono text-xs uppercase tracking-[0.2em] text-accent-indigo"
            >
              Front End Developer
            </motion.span>
            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="mt-4 font-display text-4xl font-bold leading-tight text-text-primary sm:text-5xl lg:text-6xl"
            >
              Hi, I'm{' '}
              <span className="text-gradient">Jaikrishnan</span>
            </motion.h1>
            <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mt-8 flex flex-wrap gap-4">
              <Button href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
                Get In Touch
              </Button>
              <Button href={resumeFile} download="Jaikrishnan_CV.pdf" variant="secondary">
                Download Resume
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mx-auto hidden md:block"
          >
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-accent-gradient opacity-30 blur-2xl" />
            <img
              src={profilePhoto}
              alt="Jaikrishnan"
              className="h-72 w-72 rotate-3 rounded-[2rem] border border-border object-cover shadow-2xl"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
