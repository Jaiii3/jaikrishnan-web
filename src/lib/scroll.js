export function scrollToSection(href) {
  const target = document.querySelector(href)
  if (!target) return
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
}

// Instant jump, used while a full-screen transition hides the page ('instant' overrides the global smooth scroll).
export function jumpToSection(href) {
  const target = document.querySelector(href)
  if (!target) return
  target.scrollIntoView({ behavior: 'instant', block: 'start' })
}
