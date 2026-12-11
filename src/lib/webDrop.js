import { jumpToSection } from './scroll'

// "Let's connect": a rope lowers a sealed letter, the page scrolls down to Contact, and the letter is dropped into the
// message box. Anchor is the button's centre in viewport pixels. With reduced motion we go straight to Contact.
export function webDropTo(anchor) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    jumpToSection('#contact')
    return
  }
  window.dispatchEvent(new CustomEvent('web-drop', { detail: anchor }))
}
