import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../../lib/motionVariants'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import profilePhoto from '../../assets/profile.jpg'

const paragraphs = [
  'To start my career as a Python Full Stack Developer by applying my knowledge of Python, Django, HTML, CSS, JavaScript, and databases such as SQL to build secure, scalable, and user-friendly web applications.',
  'To contribute effectively to real-world projects by writing clean, maintainable code while continuously improving my technical skills and staying updated with modern development practices.',
  'To leverage my engineering background, problem-solving skills, and strong interest in full-stack development to deliver high-quality solutions and grow as a professional in the software industry.',
]

export default function About() {
  return (
    <section id="about" className="py-24">
      <Container>
        <SectionHeading eyebrow="01 / About" title="About Me" />
        <div className="mt-12 grid grid-cols-1 items-center gap-12 md:grid-cols-3">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="relative mx-auto md:order-2"
          >
            <div className="absolute -inset-4 -z-10 rounded-full bg-accent-gradient opacity-30 blur-2xl" />
            <img
              src={profilePhoto}
              alt="Jaikrishnan"
              className="h-48 w-48 rounded-[2rem] border border-border object-cover shadow-xl"
            />
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4 md:order-1 md:col-span-2"
          >
            {paragraphs.map((p, i) => (
              <p key={i} className="text-text-muted">
                {p}
              </p>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
