import { ArrowUp, Linkedin, Mail, Phone } from 'lucide-react'
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData'

/**
 * Clean, balanced footer with quick links, contact icons, and scroll-to-top anchor.
 */
export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#050509] px-4 py-12 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-bold tracking-wide text-white">
            {PERSONAL_INFO.displayHeading}
          </p>
          <p className="mt-1 text-xs text-slate-400 sm:text-sm">
            {PERSONAL_INFO.roleLine} · {PERSONAL_INFO.location}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-xs font-medium text-slate-400 transition-colors hover:text-violet-300 sm:text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Email Rajkumar S"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-obsidian-900 text-slate-300 transition-colors hover:border-violet-500/50 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={`tel:${PERSONAL_INFO.phone}`}
            aria-label="Call Rajkumar S"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-obsidian-900 text-slate-300 transition-colors hover:border-sky-500/50 hover:text-white"
          >
            <Phone className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rajkumar S LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-obsidian-900 text-slate-300 transition-colors hover:border-blue-500/50 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="ml-2 flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/35 bg-violet-500/15 text-violet-300 transition-colors hover:bg-violet-500/25 hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-slate-900 pt-6 text-center text-xs text-slate-500 sm:text-left">
        &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. Crafted with React,
        TypeScript, Tailwind CSS &amp; Framer Motion.
      </div>
    </footer>
  )
}
