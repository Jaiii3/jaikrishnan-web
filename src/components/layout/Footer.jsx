import { ArrowUp } from 'lucide-react'
import { scrollToSection } from '../../lib/scroll'
import Container from '../ui/Container'

// A quiet footer on the same light paper as Contact: the copyright on the left, Back to top on the right.
export default function Footer() {
  return (
    <footer data-tone="light" className="-mt-px bg-paper pb-10 text-ink">
      <Container>
        <div className="flex items-center justify-between gap-6">
          <p className="text-sm font-medium text-ink-muted">&copy; {new Date().getFullYear()} Jaikrishnan</p>

          {/* Back to top: a regular black pill with the arrow inside it. */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('#home')
            }}
            className="gloss-ink ml-auto inline-flex h-9 shrink-0 items-center gap-2 rounded-full px-4 text-[13px] font-medium text-text-primary transition duration-300 hover:brightness-125"
          >
            Back to top
            <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </Container>
    </footer>
  )
}
