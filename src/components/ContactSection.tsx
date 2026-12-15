import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

/**
 * Contact section featuring direct clickable Email, Phone, and LinkedIn links
 * alongside an honest mail-client draft composer (no fabricated backend claims).
 */
export function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [draftOpened, setDraftOpened] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2500)
    } catch {
      // Fallback: mailto still works directly
    }
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Recruiter'}`,
    )
    const mailBody = encodeURIComponent(
      `Hi Rajkumar,\n\n${message.trim()}\n\n---\nFrom: ${name.trim()}\nReply-To: ${email.trim()}`,
    )

    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${mailSubject}&body=${mailBody}`
    setDraftOpened(true)
  }

  return (
    <section id="contact" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="06"
          eyebrow="Get In Touch"
          title="Let's Build"
          highlight="Something Intelligent"
          description="Open to AI/ML Engineer, Computer Vision, and Full-Stack AI roles, internships, and collaborative engineering opportunities."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.55 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="glass-panel glass-panel-hover rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="group flex items-start gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Email
                    </p>
                    <p className="mt-1 break-all font-medium text-white transition-colors group-hover:text-violet-300">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-obsidian-950/80 px-2.5 text-xs text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Phone Card */}
            <a
              href={`tel:${PERSONAL_INFO.phone}`}
              className="glass-panel glass-panel-hover group flex items-center gap-4 rounded-2xl p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/15 text-sky-300">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Phone
                </p>
                <p className="mt-1 font-medium text-white transition-colors group-hover:text-sky-300">
                  +91 {PERSONAL_INFO.phone}
                </p>
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glass-panel-hover group flex items-center justify-between gap-3 rounded-2xl p-5"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/15 text-blue-300">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    LinkedIn
                  </p>
                  <p className="mt-1 break-all font-medium text-white transition-colors group-hover:text-blue-300">
                    linkedin.com/in/rajkumar-s-6b1a8236a
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-slate-500 transition-colors group-hover:text-blue-300" />
            </a>

            {/* Location & Resume Quick Card */}
            <div className="glass-panel rounded-2xl p-5">
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <MapPin className="h-4 w-4 shrink-0 text-purple-400" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <a
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFileName}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/15 px-4 py-2.5 text-xs font-semibold text-violet-200 transition-colors hover:border-sky-400/50 hover:bg-violet-500/25 hover:text-white"
              >
                <Download className="h-4 w-4 text-sky-400" />
                Download Original Resume (PDF)
              </a>
            </div>
          </motion.div>

          {/* Direct Email Composer Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-white">
                Send a Message
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-obsidian-950/70 px-3 py-1 font-mono text-[11px] text-slate-400">
                <Info className="h-3.5 w-3.5 text-sky-400" />
                Opens your email client
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter / Hiring Manager"
                    className="w-full rounded-xl border border-slate-800 bg-obsidian-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-violet-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs text-slate-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-800 bg-obsidian-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-violet-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="AI/ML Opportunity or Project Inquiry"
                  className="w-full rounded-xl border border-slate-800 bg-obsidian-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-violet-500"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, team, or AI project..."
                  className="w-full resize-none rounded-xl border border-slate-800 bg-obsidian-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-violet-500"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-slate-400">
                  Static portfolio form — composes an email to{' '}
                  <span className="text-slate-200">{PERSONAL_INFO.email}</span>.
                </p>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:-translate-y-0.5 hover:shadow-sky-500/30"
                >
                  <Send className="h-4 w-4" />
                  <span>Compose Email</span>
                </button>
              </div>

              {draftOpened && (
                <p
                  role="status"
                  className="rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-2.5 text-xs text-sky-200"
                >
                  Email draft prepared in your mail application. If it did not
                  open automatically, use the direct copy button for{' '}
                  {PERSONAL_INFO.email}.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
