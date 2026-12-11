import { useState } from 'react'
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { ArrowRight, FileText } from 'lucide-react'
import { easeExpo, fadeUp } from '../../lib/motionVariants'
import Container from '../ui/Container'
import Button from '../ui/Button'
import { postContact } from '../../lib/api'
import { contactInfo } from '../../data/contactInfo'
import resumeFile from '../../assets/resume.pdf'

const initialForm = { name: '', email: '', message: '' }

// Labels sit above the fields, so typed text can never run underneath them. Fields are flat, with a hairline border that brightens.
const labelClass = 'block text-xs font-medium uppercase tracking-widest text-text-muted'

const inputClass =
  'mt-2 block w-full rounded-xl border border-text-primary/10 bg-ink bg-gradient-to-b from-text-primary/[0.06] to-text-primary/[0.06] px-4 py-3 text-[15px] text-text-primary placeholder:text-text-dim transition duration-300 hover:border-text-primary/20 focus:border-text-primary/25 focus:from-text-primary/[0.11] focus:to-text-primary/[0.11] focus:outline-none focus-visible:shadow-none'

// The message box keeps a fixed height and scrolls inside itself. Its scrollbar is hidden so no arrows or track
// sit on the field; the mouse wheel, touch and the keyboard still scroll it.
const textareaClass = `${inputClass} no-scrollbar resize-none break-words leading-relaxed`

function ContactRow({ icon: Icon, label, value, href, download, external }) {
  return (
    <li className="border-b border-ink/10 py-1 last:border-b-0">
      <a
        href={href}
        download={download}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className="group flex min-h-[4.5rem] items-center gap-4 px-1 py-3"
      >
        {/* Hover: the icon fills in with ink, and the text zooms in a little while a glossy glint runs across the letters. The row has no background. */}
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink transition duration-300 ease-out group-hover:scale-105 group-hover:border-ink group-hover:bg-ink group-hover:text-text-primary group-focus-visible:border-ink group-focus-visible:bg-ink group-focus-visible:text-text-primary motion-reduce:transition-colors motion-reduce:group-hover:scale-100"
        >
          <Icon size={18} strokeWidth={1.6} />
        </span>
        <span className="min-w-0 flex-1 origin-left transition-transform duration-300 ease-out group-hover:scale-105 group-focus-visible:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
          <span className="block text-xs uppercase tracking-widest text-ink-muted group-hover:text-gloss group-focus-visible:text-gloss motion-reduce:group-hover:text-ink-muted">
            {label}
          </span>
          <span className="mt-0.5 block break-words text-sm font-medium text-ink group-hover:text-gloss group-focus-visible:text-gloss motion-reduce:group-hover:text-ink">
            {value}
          </span>
        </span>
        {external && <span className="sr-only">(opens in a new tab)</span>}
      </a>
    </li>
  )
}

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
      setStatus({ text: 'Fill in your name, email and message.', tone: 'error' })
      return
    }

    setSubmitting(true)
    setStatus({ text: 'Sending…', tone: 'muted' })

    try {
      await postContact({ name: name.trim(), email: email.trim(), message: message.trim() })
      setStatus({ text: 'Message sent — thanks for reaching out.', tone: 'success' })
      setForm(initialForm)
    } catch (err) {
      setStatus({ text: err.message || 'Couldn’t send your message. Try again, or email me directly.', tone: 'error' })
    } finally {
      setSubmitting(false)
    }
  }

  const statusColor =
    status.tone === 'success' ? 'text-success' : status.tone === 'error' ? 'text-error' : 'text-text-muted'

  return (
    <section id="contact" data-tone="light" aria-labelledby="contact-title" className="flex min-h-[calc(100svh-1.75rem)] scroll-mt-[-1.5rem] flex-col justify-center bg-paper pb-8 pt-28 text-ink lg:pt-32">
      <Container>
        <div className="mx-auto text-center">
          <h2 id="contact-title" className="whitespace-nowrap font-display text-[clamp(1.4rem,7.6vw,2.25rem)] font-title font-wide uppercase leading-tight tracking-[-0.04em] sm:text-[clamp(2rem,4vw,3.25rem)]">
            Let’s build something
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-muted">
            Open to frontend and React Native roles, freelance work and collaborations.
          </p>
        </div>

        {/* Two separate cards: ways to reach me on the left, the message form on the right. */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          transition={{ duration: 0.8, ease: easeExpo }}
          className="mt-8 grid items-stretch gap-5 lg:grid-cols-5"
        >
            <div className="lg:col-span-2">
              <h3 className="font-display text-xl font-title text-ink">Prefer a direct line?</h3>
              <ul className="mt-4">
                {contactInfo.map((item) => (
                  <ContactRow
                    key={item.id}
                    icon={Icons[item.icon]}
                    label={item.label}
                    value={item.value}
                    href={item.href}
                    external={item.href.startsWith('http')}
                  />
                ))}
                <ContactRow icon={FileText} label="Resume" value="Download PDF" href={resumeFile} download="Jaikrishnan_CV.pdf" />
              </ul>
            </div>

            {/* The card stretches to the bottom of the Download PDF row. */}
            <div
              data-tone="dark"
              className="relative flex flex-col overflow-hidden rounded-3xl border border-text-primary/20 bg-ink p-6 text-text-primary shadow-[inset_0_1px_0_rgba(244,244,244,0.3),inset_0_-1px_0_rgba(244,244,244,0.05),0_30px_60px_-30px_rgba(17,17,17,0.7)] sm:p-7 lg:col-span-3"
            >
              {/* Gloss: a bright sheen over the top half and one soft diagonal glint. */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-text-primary/[0.14] to-transparent" />
                <div className="absolute -left-1/4 top-0 h-full w-1/3 -skew-x-[20deg] bg-gradient-to-r from-transparent via-text-primary/[0.07] to-transparent" />
              </div>

              <div className="relative flex flex-1 flex-col">
                {/* The heading, the two short fields, the message and the button are spread with equal gaps over the card's height. */}
                <form onSubmit={handleSubmit} noValidate className="flex flex-1 flex-col justify-between gap-3.5">
                  <div>
                    <h3 className="font-display text-xl font-title">Send a message</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-muted">Tell me a little about what you’re working on.</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className={labelClass}>
                        Name
                      </label>
                      <input id="name" name="name" type="text" autoComplete="name" value={form.name} onChange={handleChange} placeholder="Your name" className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClass}>
                        Email
                      </label>
                      <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={inputClass} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className={labelClass}>
                      Message
                    </label>
                    <textarea id="message" name="message" rows={4} value={form.message} onChange={handleChange} placeholder="What are you working on?" className={textareaClass} />
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p role="status" aria-live="polite" className={`text-sm ${statusColor}`}>
                      {status.text}
                    </p>
                    <Button as="button" type="submit" disabled={submitting} className="!min-h-10 !gap-1.5 !px-5 !py-2 text-[13px] sm:shrink-0">
                      {submitting ? 'Sending…' : 'Send message'}
                      <ArrowRight size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                    </Button>
                  </div>
                </form>
              </div>
            </div>
        </motion.div>
      </Container>
    </section>
  )
}
