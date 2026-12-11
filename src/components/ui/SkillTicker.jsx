import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { ArrowRight, Pause, Play } from 'lucide-react'
import { easeExpo } from '../../lib/motionVariants'
import { scrollToSection } from '../../lib/scroll'
import { skills } from '../../data/skills'

const STEP_MS = 2200

/**
 * Hero stack card: "Building with ___" cycles through the core skills, one word at a time.
 * Pauses on hover or focus, has a pause button, and stays still when the visitor prefers reduced motion.
 */
export default function SkillTicker({ className = '' }) {
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [holding, setHolding] = useState(false)
  const running = !reduceMotion && !paused && !holding

  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % skills.length), STEP_MS)
    return () => clearInterval(timer)
  }, [running])

  const skill = skills[index]
  const Icon = Icons[skill.icon]

  return (
    <div
      onMouseEnter={() => setHolding(true)}
      onMouseLeave={() => setHolding(false)}
      onFocus={() => setHolding(true)}
      onBlur={() => setHolding(false)}
      className={`flex flex-col rounded-2xl bg-ink p-5 text-text-primary ${className}`}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border-strong">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={skill.id}
                initial={{ opacity: 0, scale: 0.5, rotate: -30 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.5, rotate: 30 }}
                transition={{ duration: 0.3 }}
              >
                <Icon size={18} aria-hidden="true" />
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="text-xs font-medium uppercase tracking-widest text-text-muted">(Stack)</span>
        </span>
        <a
          href="#skills"
          onClick={(e) => {
            e.preventDefault()
            scrollToSection('#skills')
          }}
          className="group flex h-11 w-11 items-center justify-center rounded-full bg-text-primary text-ink transition-colors hover:bg-paper"
        >
          <ArrowRight size={18} aria-hidden="true" />
          <span className="sr-only">See all skills</span>
        </a>
      </div>

      <p className="mt-8 text-sm text-text-muted">Building with</p>
      <div className="relative mt-1 h-10 overflow-hidden" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.p
            key={skill.id}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.6, ease: easeExpo }}
            className="absolute inset-x-0 top-0 whitespace-nowrap font-display text-2xl font-title font-wide uppercase leading-10 xl:text-3xl xl:leading-10"
          >
            {skill.name}
          </motion.p>
        </AnimatePresence>
      </div>
      <p className="sr-only">Core stack: {skills.map((s) => s.name).join(', ')}.</p>

      <div className="mt-6 flex items-center gap-4">
        <ol className="flex flex-1 gap-1" aria-hidden="true">
          {skills.map((s, i) => (
            <li key={s.id} className="h-0.5 flex-1 overflow-hidden rounded-full bg-text-primary/20">
              {i < index && <span className="block h-full bg-text-primary" />}
              {i === index && (
                <motion.span
                  key={`${s.id}-${running}`}
                  className="block h-full origin-left bg-text-primary"
                  initial={{ scaleX: running ? 0 : 1 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: running ? STEP_MS / 1000 : 0, ease: 'linear' }}
                />
              )}
            </li>
          ))}
        </ol>
        {!reduceMotion && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play the skills list' : 'Pause the skills list'}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border-strong transition-colors hover:border-text-primary"
          >
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        )}
      </div>
    </div>
  )
}
