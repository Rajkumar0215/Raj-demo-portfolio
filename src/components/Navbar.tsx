import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData'

/**
 * Floating glass navigation bar with active-section tracking, scroll progress,
 * resume quick-download, and responsive mobile menu.
 */
export function Navbar() {
  const [activeId, setActiveId] = useState<string>('hero')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)

      const sections = ['hero', ...NAV_ITEMS.map((n) => n.id)]
      const scrollPos = window.scrollY + 180

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(sections[i])
          break
        }
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleNavClick = () => {
    setMobileOpen(false)
  }

  return (
    <>
      {/* Top scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-violet-500 via-purple-400 to-sky-400"
      />

      <header className="fixed left-0 right-0 top-0 z-40 px-4 pt-4 sm:px-6">
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'glass-panel shadow-[0_12px_40px_-15px_rgba(0,0,0,0.8)]'
              : 'border border-transparent bg-transparent'
          }`}
        >
          {/* Brand Monogram */}
          <a
            href="#hero"
            onClick={handleNavClick}
            className="group flex items-center gap-3 focus:outline-none"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/40 bg-gradient-to-br from-violet-500/20 to-sky-500/15 font-display text-sm font-bold tracking-wider text-white transition-transform duration-300 group-hover:scale-105">
              RS
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#07070b] bg-sky-400" />
            </div>
            <div className="hidden sm:block">
              <p className="font-display text-sm font-semibold tracking-wide text-slate-100">
                RAJKUMAR S
              </p>
              <p className="font-mono text-[11px] text-slate-400">
                AI/ML &amp; Computer Vision
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-lg border border-violet-500/30 bg-violet-500/15"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Desktop Resume CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.resumeUrl}
              download={PERSONAL_INFO.resumeFileName}
              className="hidden items-center gap-2 rounded-xl border border-violet-500/35 bg-violet-500/15 px-4 py-2 text-xs font-semibold tracking-wide text-violet-200 transition-all hover:border-sky-400/50 hover:bg-violet-500/25 hover:text-white sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5 text-sky-400" />
              Resume
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/60 bg-obsidian-900/80 text-slate-200 transition-colors hover:border-violet-500/50 hover:text-white lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="glass-panel mx-auto mt-2 max-w-6xl rounded-2xl p-4 lg:hidden"
            >
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={handleNavClick}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                          isActive
                            ? 'border border-violet-500/30 bg-violet-500/15 text-white'
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                        )}
                      </a>
                    </li>
                  )
                })}
              </ul>
              <div className="mt-3 border-t border-slate-800 pt-3">
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download={PERSONAL_INFO.resumeFileName}
                  onClick={handleNavClick}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/20"
                >
                  <Download className="h-4 w-4" />
                  Download Resume (PDF)
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
