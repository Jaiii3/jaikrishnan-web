import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { easeExpo } from '../../lib/motionVariants'
import { scrollToSection } from '../../lib/scroll'
import { webDropTo } from '../../lib/webDrop'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

// Tone of the section (or nested panel) under a point. Last match wins: nested panels come after their section.
function toneAt(x, y) {
  const under = [...document.querySelectorAll('[data-tone]')].findLast((el) => {
    const rect = el.getBoundingClientRect()
    return rect.top <= y && rect.bottom > y && rect.left <= x && rect.right > x
  })
  return under?.dataset.tone ?? 'light'
}

function centre(el, fallbackX) {
  const rect = el?.getBoundingClientRect()
  return rect && rect.width ? [rect.left + rect.width / 2, rect.top + rect.height / 2] : [fallbackX, 40]
}

export default function Navbar() {
  const [onDark, setOnDark] = useState(false)
  const [pillDark, setPillDark] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')
  const ctaRef = useRef(null)
  const pillRef = useRef(null)
  // After a click, ignore the scroll observer briefly so the pill doesn't stop at every section on the way.
  const lockUntil = useRef(0)

  useEffect(() => {
    // Sections mark their background with data-tone; the glass and the CTA flip to contrast with what is under them.
    const onScroll = () => {
      setOnDark(toneAt(...centre(ctaRef.current, window.innerWidth - 40)) === 'dark')
      setPillDark(toneAt(...centre(pillRef.current, 80)) === 'dark')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    // The active link is whichever section covers the middle of the screen. Sections are looked up on every scroll,
    // because Projects swaps its markup after the first render and an element found at mount would be stale.
    const update = () => {
      if (Date.now() <= lockUntil.current) return
      const middle = window.innerHeight / 2
      const current = NAV_LINKS.map((link) => document.querySelector(link.href)).find((section) => {
        if (!section) return false
        const { top, bottom } = section.getBoundingClientRect()
        return top <= middle && bottom > middle
      })
      if (current) setActive(`#${current.id}`)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    setActive(href)
    lockUntil.current = Date.now() + 1200
    scrollToSection(href)
  }

  // Let's connect: the rope and letter run. The nav pill is held on Contact until it is over.
  const connect = (e) => {
    e.preventDefault()
    setOpen(false)
    setActive('#contact')
    lockUntil.current = Date.now() + 9500
    const rect = e.currentTarget.getBoundingClientRect()
    webDropTo({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.nav
        aria-label="Main"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: easeExpo, delay: 0.2 }}
        className="mx-auto flex max-w-editorial items-center justify-between gap-4 px-4 py-5 sm:px-8 lg:px-14"
      >
        <ul
          ref={pillRef}
          className={`relative hidden items-center overflow-hidden rounded-full p-1 transition-colors duration-500 lg:flex ${
            pillDark ? 'glass-dark' : 'glass-light'
          }`}
        >
          {/* One sweep of light across the glass after the page loads. */}
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -skew-x-12 bg-text-primary/50 blur-md"
            initial={{ x: '-150%', opacity: 0 }}
            animate={{ x: '520%', opacity: [0, 1, 0] }}
            transition={{ duration: 1.4, ease: 'easeInOut', delay: 0.9 }}
          />
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="relative">
              {active === link.href && (
                <motion.span
                  layoutId="nav-pill"
                  className={`absolute inset-0 rounded-full ${pillDark ? 'bg-text-primary' : 'bg-ink'}`}
                  transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                />
              )}
              <a
                href={link.href}
                onClick={(e) => go(e, link.href)}
                aria-current={active === link.href ? 'true' : undefined}
                className={`group relative z-10 block rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
                  active === link.href
                    ? pillDark
                      ? 'text-ink'
                      : 'text-text-primary'
                    : pillDark
                      ? 'text-text-primary'
                      : 'text-ink'
                }`}
              >
                {/* Hover: the label zooms in a little and a gradient sweeps across the text. */}
                <span
                  className={`block transition-transform duration-300 ease-out group-hover:scale-110 motion-reduce:transition-none ${
                    active === link.href ? '' : pillDark ? 'group-hover:text-gradient-light' : 'group-hover:text-gradient-ink'
                  }`}
                >
                  {link.label}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors duration-500 lg:hidden ${
            pillDark ? 'glass-dark text-text-primary' : 'glass-light text-ink'
          }`}
        >
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          Menu
        </button>

        <a
          ref={ctaRef}
          href="#contact"
          onClick={connect}
          className={`group inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full px-3 text-sm font-medium transition duration-300 sm:px-5 ${
            onDark ? 'gloss-light text-ink hover:brightness-95' : 'gloss-ink text-text-primary hover:brightness-125'
          }`}
        >
          <span className="hidden sm:inline">Let&apos;s connect</span>
          <span className="sr-only sm:hidden">Let&apos;s connect</span>
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="glass-light mx-4 rounded-2xl p-2 sm:mx-8 lg:hidden"
          >
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => go(e, link.href)}
                    aria-current={active === link.href ? 'true' : undefined}
                    className={`block rounded-xl px-4 py-3 text-base font-medium ${
                      active === link.href ? 'bg-ink text-text-primary' : 'text-ink hover:bg-text-primary/60'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
