import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import * as Icons from 'lucide-react'
import { easeExpo } from '../../lib/motionVariants'
import Container from '../ui/Container'
import { skills, tools } from '../../data/skills'
import { brandIcons as BRANDS } from '../../data/brandIcons'

const INTRO = 'A frontend core in React and TypeScript, backed by Python, Django and SQL on the server.'
const GAP = 16
const MID = Math.floor(skills.length / 2)
const DOTS = 5
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

// Light brand colours (yellow, cyan, green) need a dark tile behind them; dark ones need a white tile.
const isLight = (hex) => {
  const n = parseInt(hex, 16)
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 > 0.5
}

// Entrance, played when the row itself scrolls into view: every card starts stacked on the middle one, then they
// deal out to their places, the nearest first. Only transform and opacity move, so it stays on the GPU.
const rise = {
  hidden: ({ d, step }) => ({ opacity: 0, x: -d * step, scale: 0.8 }),
  visible: ({ d }) => {
    const t = { duration: 1.5, ease: easeExpo, delay: 0.1 + Math.abs(d) * 0.05 }
    return { opacity: 1, x: 0, scale: 1, transition: { x: t, scale: t, opacity: { duration: 0.7, delay: t.delay } } }
  },
}
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeExpo, delay: 0.9 } },
}

function Logo({ skill, color, size }) {
  const brand = BRANDS[skill.brand]
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className="transition-colors duration-500" style={{ fill: color }}>
        <path d={brand.path} />
      </svg>
    )
  }
  const Icon = Icons[skill.icon]
  return <Icon size={size} strokeWidth={1.4} aria-hidden="true" style={{ color }} />
}

export default function Skills() {
  const scrollerRef = useRef(null)
  const cardRefs = useRef([])
  const drag = useRef(null)
  const frame = useRef(0)
  const [active, setActive] = useState(MID)
  const [settled, setSettled] = useState(false)
  const inView = useInView(scrollerRef, { once: true, amount: 0.4 })
  const state = inView ? 'visible' : 'hidden'

  // Snapping would follow the stacked cards as they deal out and drag the row to the start, so it only switches on
  // once the entrance is over.
  useEffect(() => {
    if (!inView) return undefined
    const id = setTimeout(() => setSettled(true), 2300)
    return () => clearTimeout(id)
  }, [inView])
  // Distance between two neighbouring cards, so the stacked start of the entrance matches the screen size.
  const step = window.innerWidth >= 1024 ? 15 * 16 + GAP : window.innerWidth >= 640 ? 14 * 16 + GAP : window.innerWidth * 0.68 + GAP

  // The row is a drum seen from inside. Each card is turned by how far it is from the middle: the one in the centre is
  // the smallest and faces you; the further out, the more it turns away and the larger it gets.
  const pose = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return
    const mid = el.scrollLeft + el.clientWidth / 2
    let nearest = 0
    let nearestDist = Infinity
    cardRefs.current.forEach((node, i) => {
      if (!node) return
      const li = node.closest('li')
      const dist = li.offsetLeft + li.offsetWidth / 2 - mid
      const t = dist / (li.offsetWidth + GAP)
      const a = Math.min(Math.abs(t), 3)
      node.style.transform = `perspective(900px) rotateY(${clamp(-t * 17, -60, 60)}deg) scale(${0.86 + a * 0.065})`
      if (Math.abs(dist) < nearestDist) {
        nearestDist = Math.abs(dist)
        nearest = i
      }
    })
    setActive((prev) => (prev === nearest ? prev : nearest))
  }, [])

  const onScroll = () => {
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(pose)
  }

  const centreOn = (i, behavior) => {
    const el = scrollerRef.current
    const li = el.children[0].children[i]
    el.scrollTo({ left: li.offsetLeft + li.offsetWidth / 2 - el.clientWidth / 2, behavior })
  }

  // Start on the middle skill so the drum curves away on both sides.
  useEffect(() => {
    centreOn(MID, 'instant')
    pose()
    window.addEventListener('resize', pose)
    return () => {
      window.removeEventListener('resize', pose)
      cancelAnimationFrame(frame.current)
    }
  }, [pose])

  const slide = (dir) => {
    const el = scrollerRef.current
    el.scrollBy({ left: dir * (el.querySelector('li').offsetWidth + GAP), behavior: 'smooth' })
  }
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') slide(1)
    if (e.key === 'ArrowLeft') slide(-1)
  }

  // Touch swipes natively; with a mouse the row is dragged by hand, then snaps to the nearest card.
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse') return
    const el = scrollerRef.current
    drag.current = { x: e.clientX, left: el.scrollLeft }
    el.style.scrollSnapType = 'none'
    el.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e) => {
    if (!drag.current) return
    scrollerRef.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x)
  }
  const onPointerEnd = () => {
    if (!drag.current) return
    drag.current = null
    scrollerRef.current.style.scrollSnapType = ''
  }

  return (
    <section id="skills" data-tone="light" aria-labelledby="skills-title" className="min-h-svh overflow-x-clip bg-paper pb-16 pt-32 text-ink lg:pb-12 lg:pt-32">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <h2 id="skills-title" className="font-display text-section font-title font-wide uppercase lg:whitespace-nowrap">
            What I build with
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink-muted lg:max-w-2xl">{INTRO}</p>
        </div>
      </Container>

      <div
        ref={scrollerRef}
        role="group"
        aria-roledescription="carousel"
        aria-label="Skills, scroll sideways"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onScroll={onScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        style={{ paddingInline: 'calc(50% - var(--card) / 2)', scrollPaddingInline: 'calc(50% - var(--card) / 2)' }}
        className={`no-scrollbar mask-fade-x relative mt-1 cursor-grab select-none overflow-x-auto scroll-smooth pb-8 pt-8 [--card:68vw] active:cursor-grabbing sm:[--card:14rem] lg:[--card:15rem] ${
          settled ? 'snap-x snap-mandatory' : ''
        }`}
      >
        <ul className="flex w-max" style={{ gap: GAP }}>
          {skills.map((skill, i) => {
            const isActive = i === active
            const brand = BRANDS[skill.brand]
            const hex = brand ? `#${brand.hex}` : '#111111'
            const glow = brand ? hex : '#8A8A8A'
            const tileDark = brand ? isLight(brand.hex) : false
            return (
              <motion.li
                key={skill.id}
                variants={rise}
                custom={{ d: i - MID, step }}
                initial="hidden"
                animate={state}
                className="shrink-0 snap-center"
                style={{ width: 'var(--card)' }}
                aria-current={isActive ? 'true' : undefined}
              >
                {/* Hover lifts the card; the drum pose sits on the inner element so the two never fight. */}
                <div className="transition-transform duration-500 ease-out hover:-translate-y-2 motion-reduce:transition-none">
                  <div
                    ref={(node) => (cardRefs.current[i] = node)}
                    className={`no-backdrop group relative flex h-[18.5rem] flex-col overflow-hidden rounded-[1.75rem] p-6 transition-colors duration-500 will-change-transform lg:h-[18.5rem] ${
                      isActive ? 'gloss-ink text-text-primary' : 'glass-light text-ink'
                    }`}
                  >
                    {/* A soft glow in the skill's own colour rises from the bottom of the centre card. */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 bottom-0 h-3/5 transition-opacity duration-700 ${isActive ? 'opacity-100' : 'opacity-0'}`}
                      style={{ background: `radial-gradient(70% 90% at 50% 100%, ${glow}38, transparent 70%)` }}
                    />

                    {/* The logo: it floats gently on the centre card and takes its brand colour there. */}
                    <div className="relative flex flex-1 items-center justify-center">
                      <motion.span
                        aria-hidden="true"
                        animate={isActive ? { y: [0, -6, 0] } : { y: 0 }}
                        transition={isActive ? { duration: 3.2, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.4 }}
                        className={`flex size-24 items-center justify-center rounded-3xl transition-[background-color,box-shadow] duration-500 group-hover:scale-105 ${
                          isActive
                            ? `${tileDark ? 'bg-[#111111]' : 'bg-white'} shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)]`
                            : 'bg-ink/[0.05] ring-1 ring-ink/10'
                        }`}
                      >
                        <Logo skill={skill} color={isActive ? hex : '#111111'} size={44} />
                      </motion.span>
                    </div>

                    <div className="relative">
                      <h3 className="font-display text-xl font-title font-wide uppercase leading-tight">{skill.name}</h3>
                      <span aria-hidden="true" className={`mt-3 block h-px w-8 transition-[width] duration-500 group-hover:w-16 ${isActive ? 'bg-text-primary/40' : 'bg-ink/25'}`} />
                      <p className={`mt-3 text-sm leading-relaxed ${isActive ? 'text-text-muted' : 'text-ink-muted'}`}>{skill.blurb}</p>
                    </div>
                  </div>
                </div>
              </motion.li>
            )
          })}
        </ul>
      </div>

      {/* Five dots that travel with the row: the long one is the skill in the middle; click a dot to jump to it. */}
      <motion.div variants={fadeUp} initial="hidden" animate={state} className="flex justify-center">
        <div className="flex items-center gap-1">
          {skills.map((skill, i) => ({ skill, i }))
            .slice(clamp(active - 2, 0, skills.length - DOTS), clamp(active - 2, 0, skills.length - DOTS) + DOTS)
            .map(({ skill, i }) => (
              <button
                key={skill.id}
                type="button"
                onClick={() => centreOn(i, 'smooth')}
                aria-label={`Show ${skill.name}`}
                aria-current={i === active ? 'true' : undefined}
                className="group flex h-7 items-center px-1"
              >
                <span
                  className={`block h-1 rounded-full transition-all duration-500 ease-out ${
                    i === active ? 'w-5 bg-ink' : 'w-1 bg-ink/25 group-hover:bg-ink/60'
                  }`}
                />
              </button>
            ))}
        </div>
      </motion.div>

      <Container>
        <motion.div variants={fadeUp} initial="hidden" animate={state} className="mt-6 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">Also working with</p>
          <ul className="mt-3 flex flex-wrap justify-center gap-2">
            {tools.map((tool) => (
              <li key={tool} className="glass-light rounded-full px-3.5 py-1.5 text-[13px] font-medium">
                {tool}
              </li>
            ))}
          </ul>
        </motion.div>
      </Container>
    </section>
  )
}
