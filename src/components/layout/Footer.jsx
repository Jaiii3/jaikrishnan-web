import * as Icons from 'lucide-react'
import { socialLinks } from '../../data/contactInfo'
import Container from '../ui/Container'

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-6">
          {socialLinks.map((link) => {
            const Icon = Icons[link.icon]
            return (
              <a
                key={link.id}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text-primary"
              >
                <Icon size={16} />
                {link.label}
              </a>
            )
          })}
        </div>
        <p className="font-mono text-xs text-text-muted">&copy; 2025 Jaikrishnan. All rights reserved.</p>
      </Container>
    </footer>
  )
}
