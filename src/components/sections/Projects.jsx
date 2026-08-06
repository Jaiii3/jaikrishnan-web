import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/motionVariants'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Card from '../ui/Card'
import { projects } from '../../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <Container>
        <SectionHeading eyebrow="04 / Projects" title="My Projects" />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {projects.map((project) => {
            const Icon = Icons[project.icon]
            return (
              <motion.div
                key={project.id}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className={project.featured ? 'md:col-span-2' : 'md:col-span-1'}
              >
                <Card glow={project.featured} className="flex h-full flex-col">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-gradient">
                    <Icon size={22} className="text-base" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-text-primary">{project.title}</h3>
                  <p className="mt-2 flex-1 text-text-muted">{project.description}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.links.map((link) => {
                      const LinkIcon = Icons[link.icon]
                      return (
                        <a
                          key={link.href}
                          href={link.href}
                          target={link.href.startsWith('http') ? '_blank' : undefined}
                          rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm text-text-primary transition-colors hover:border-accent-indigo/60"
                        >
                          {link.label}
                          <LinkIcon size={14} />
                        </a>
                      )
                    })}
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
