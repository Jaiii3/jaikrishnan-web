import { useState } from 'react'
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { FileText } from 'lucide-react'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/motionVariants'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Card from '../ui/Card'
import Button from '../ui/Button'
import { postContact } from '../../lib/api'
import { contactInfo } from '../../data/contactInfo'
import resumeFile from '../../assets/resume.pdf'

const initialForm = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState({ text: '', tone: 'muted' })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const { name, email, message } = form

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ text: 'Please fill in all fields.', tone: 'error' })
      return
    }

    setSubmitting(true)
    setStatus({ text: 'Sending...', tone: 'muted' })

    try {
      await postContact({ name: name.trim(), email: email.trim(), message: message.trim() })
      setStatus({ text: 'Thank you! Your message has been sent.', tone: 'success' })
      setForm(initialForm)
    } catch (err) {
      setStatus({ text: err.message || 'Could not reach the server. Please try again later.', tone: 'error' })
    } finally {
      setSubmitting(false)
    }
  }

  const statusColor =
    status.tone === 'success' ? 'text-success' : status.tone === 'error' ? 'text-error' : 'text-text-muted'

  return (
    <section id="contact" className="py-24">
      <Container>
        <SectionHeading eyebrow="05 / Contact" title="Get In Touch" />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <Card className="h-full">
              <h3 className="font-display text-lg font-semibold text-text-primary">Contact Information</h3>
              <div className="mt-6 space-y-5">
                {contactInfo.map((item) => {
                  const Icon = Icons[item.icon]
                  return (
                    <div key={item.id} className="flex items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-gradient">
                        <Icon size={18} className="text-base" />
                      </div>
                      <div>
                        <p className="font-mono text-xs text-text-muted">{item.label}</p>
                        <a
                          href={item.href}
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-text-primary hover:text-accent-indigo"
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>
                  )
                })}
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-gradient">
                    <FileText size={18} className="text-base" />
                  </div>
                  <div>
                    <p className="font-mono text-xs text-text-muted">Resume</p>
                    <a href={resumeFile} download="Jaikrishnan_CV.pdf" className="text-text-primary hover:text-accent-indigo">
                      Download Resume (PDF)
                    </a>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
            <Card className="h-full">
              <h3 className="font-display text-lg font-semibold text-text-primary">Send Message</h3>
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="name" className="font-mono text-xs text-text-muted">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="mt-1 w-full rounded-lg border border-border bg-base/60 px-4 py-2.5 text-text-primary placeholder:text-text-muted focus:border-accent-indigo focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="font-mono text-xs text-text-muted">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className="mt-1 w-full rounded-lg border border-border bg-base/60 px-4 py-2.5 text-text-primary placeholder:text-text-muted focus:border-accent-indigo focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="font-mono text-xs text-text-muted">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    className="mt-1 w-full resize-none rounded-lg border border-border bg-base/60 px-4 py-2.5 text-text-primary placeholder:text-text-muted focus:border-accent-indigo focus:outline-none"
                  />
                </div>
                <Button as="button" type="submit" disabled={submitting} className="w-full">
                  {submitting ? 'Sending...' : 'Send Message'}
                </Button>
                {status.text && <p className={`text-sm ${statusColor}`}>{status.text}</p>}
              </form>
            </Card>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
