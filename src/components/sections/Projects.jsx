import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { easeExpo, fadeUp, staggerContainer } from '../../lib/motionVariants'
import { scrollToSection } from '../../lib/scroll'
import Container from '../ui/Container'
import { projects } from '../../data/projects'

function ProjectLink({ link }) {
  const external = link.href.startsWith('http')
  return (
    <a
      href={link.href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onClick={
        external
          ? undefined
          : (e) => {
              e.preventDefault()
              scrollToSection(link.href)
            }
      }
      className="group/link inline-flex min-h-10 items-center gap-2 rounded-full bg-text-primary px-4 text-xs font-medium text-ink transition-colors hover:bg-paper"
    >
      {link.label}
      <ArrowRight size={14} aria-hidden="true" />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  )
}

/** Soft grey light and one wide arc behind the cards, so the frosted glass has something to blur. */
function Glow() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute left-1/2 top-[58%] h-[26rem] w-[48rem] max-w-[130vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-text-primary/[0.16] blur-[110px]" />
      <div className="absolute -bottom-32 -left-24 size-[22rem] rounded-full bg-text-primary/[0.08] blur-[100px]" />
      <div className="absolute -right-24 top-10 size-[22rem] rounded-full bg-text-primary/10 blur-[100px]" />
      <div className="absolute left-1/2 top-[52%] size-[64rem] -translate-x-1/2 rounded-full border-t border-text-primary/25 shadow-[0_-24px_70px_-30px_rgba(244,244,244,0.35)]" />
    </div>
  )
}

/** One project as a frosted-glass card that grows a little and lights up under the pointer on hover: title, a line about it, the stack as a check list, one button. */
function trackPointer(e) {
  const { left, top } = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - top}px`)
}

function ProjectCard({ project, featured }) {
  return (
    <article
      onMouseMove={trackPointer}
      className={`group relative flex min-h-[27rem] w-full flex-col overflow-hidden rounded-[2rem] border bg-gradient-to-b p-6 backdrop-blur-2xl transition duration-500 ease-out hover:scale-[1.03] hover:border-text-primary/40 motion-reduce:transition-none motion-reduce:hover:scale-100 ${
        featured
          ? 'border-text-primary/30 from-text-primary/[0.14] to-text-primary/[0.04] shadow-[inset_0_1px_0_rgba(244,244,244,0.3),0_30px_60px_-30px_rgba(0,0,0,0.9)]'
          : 'border-text-primary/15 from-text-primary/[0.08] to-text-primary/[0.02] shadow-[inset_0_1px_0_rgba(244,244,244,0.15)]'
      }`}
    >
      {/* A soft spotlight that follows the pointer across the glass. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:hidden"
        style={{ background: 'radial-gradient(260px circle at var(--mx, 50%) var(--my, 30%), rgb(244 244 244 / 0.16), transparent 70%)' }}
      />
      <h3 className="font-display text-2xl font-title leading-tight">{project.short}</h3>
      <p className="mt-3 text-[13px] leading-6 text-text-muted">{project.description}</p>

      <ul className="mt-6 space-y-3" aria-label="Built with">
        {project.stack.map((item) => (
          <li key={item} className="flex items-center gap-3 text-[13px] text-text-primary/90">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-text-primary/15 transition-colors duration-300 group-hover:bg-text-primary group-hover:text-ink">
              <Check size={11} strokeWidth={2.5} aria-hidden="true" />
            </span>
            {item}
          </li>
        ))}
      </ul>

      {project.links.length > 0 && (
        <div className="mt-auto flex flex-wrap justify-center gap-3 pt-8">
          {project.links.map((link) => (
            <ProjectLink key={link.href} link={link} />
          ))}
        </div>
      )}
    </article>
  )
}

export default function Projects() {
  return (
    <section
      id="projects"
      data-tone="dark"
      aria-labelledby="projects-title"
      className="relative isolate overflow-hidden bg-canvas py-24 text-text-primary lg:py-32"
    >
      <Glow />
      <Container>
        {/* The title is the huge faint word behind the cards; the cards cover its lower half. */}
        <div className="relative pt-[clamp(4.5rem,calc(10.5vw+2rem),11.35rem)]">
          <h2
            id="projects-title"
            className="pointer-events-none absolute left-1/2 top-0 -z-10 -translate-x-1/2 select-none whitespace-nowrap bg-gradient-to-b from-text-primary/30 to-text-primary/0 bg-clip-text font-display text-[clamp(4.5rem,19vw,17rem)] font-title leading-none text-transparent"
          >
            Projects
          </h2>

          {/* Three cards side by side on large screens; a swipeable row on smaller ones. */}
          <motion.ul
            aria-label="Projects"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:-mx-8 sm:px-8 lg:mx-auto lg:grid lg:max-w-[62rem] lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0"
          >
            {projects.map((project, i) => (
              <motion.li
                key={project.id}
                variants={fadeUp}
                transition={{ duration: 0.7, ease: easeExpo }}
                className={`flex w-[80vw] shrink-0 snap-center sm:w-[22rem] lg:w-auto ${i === 1 ? 'lg:relative lg:-top-5' : 'lg:relative lg:top-2'}`}
              >
                <ProjectCard project={project} featured={i === 1} />
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </Container>
    </section>
  )
}
