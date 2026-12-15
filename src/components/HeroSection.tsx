import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownRight,
  Download,
  Linkedin,
  Mail,
  MapPin,
  ScanEye,
  Sparkles,
} from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolioData'

const ROTATING_SPECIALTIES = [
  'Computer Vision & YOLO Pipelines',
  'Deep Learning & Neural Architectures',
  'NLP & Agentic LLM Workflows',
  'End-to-End AI Web Applications',
]

/**
 * Asymmetrical hero section showcasing Rajkumar S.'s actual photograph inside
 * a Computer-Vision-inspired glass frame alongside bold modern typography.
 */
export function HeroSection() {
  const [specialtyIdx, setSpecialtyIdx] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSpecialtyIdx((prev) => (prev + 1) % ROTATING_SPECIALTIES.length)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-20 pt-28 sm:px-6 lg:pt-32"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Editorial Intro & Typography */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-200"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
            </span>
            <span className="font-mono tracking-wider text-sky-300">
              AI/ML ENGINEER
            </span>
            <span className="text-slate-500">/</span>
            <span className="text-slate-300">Chennai, India</span>
          </motion.div>

          {/* Main Name Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            <span className="block text-slate-100">{PERSONAL_INFO.displayHeading}</span>
            <span className="mt-2 block bg-gradient-to-r from-violet-400 via-purple-400 to-sky-400 bg-clip-text text-2xl font-semibold tracking-tight text-transparent sm:text-3xl lg:text-4xl">
              {PERSONAL_INFO.subtitle}
            </span>
          </motion.h1>

          {/* Animated Focus Ticker */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 flex items-center gap-3 text-sm sm:text-base"
          >
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-slate-800 bg-obsidian-900/90 px-2.5 py-1 font-mono text-xs text-sky-400">
              <Sparkles className="h-3.5 w-3.5" />
              FOCUS
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={specialtyIdx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28 }}
                className="font-medium text-slate-200"
              >
                {ROTATING_SPECIALTIES[specialtyIdx]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          {/* Short Professional Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            Building end-to-end intelligent systems—from auditing 8,000+ image
            datasets and training real-time YOLO object detectors to architecting
            NLP assessment platforms and agentic LLM workflows.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(139,92,246,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-8px_rgba(56,189,248,0.5)]"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={PERSONAL_INFO.resumeUrl}
              download={PERSONAL_INFO.resumeFileName}
              className="inline-flex items-center gap-2.5 rounded-xl border border-slate-700/80 bg-obsidian-900/75 px-6 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/60 hover:bg-violet-500/10 hover:text-white"
            >
              <Download className="h-4 w-4 text-sky-400" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Quick Contact Meta Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-800/80 pt-6 text-xs text-slate-400 sm:text-sm"
          >
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-violet-300"
            >
              <Mail className="h-4 w-4 text-violet-400" />
              <span>{PERSONAL_INFO.email}</span>
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-sky-300"
            >
              <Linkedin className="h-4 w-4 text-sky-400" />
              <span>LinkedIn Profile</span>
            </a>
            <span className="inline-flex items-center gap-2 text-slate-400">
              <MapPin className="h-4 w-4 text-purple-400" />
              <span>{PERSONAL_INFO.location}</span>
            </span>
          </motion.div>
        </div>

        {/* Right Column: Bespoke Portrait Frame with CV Reticle Styling */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md"
        >
          {/* Ambient back halo */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-violet-600/30 via-purple-500/15 to-sky-500/30 blur-2xl"
          />

          <div className="glass-panel relative overflow-hidden rounded-[1.75rem] p-3.5 shadow-2xl">
            {/* Top HUD bar */}
            <div className="mb-3 flex items-center justify-between px-1 font-mono text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-sky-300">
                <ScanEye className="h-3.5 w-3.5" />
                CV_PROFILE // ID: RS-27
              </span>
              <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 text-[10px] text-violet-300">
                B.E. AI &amp; ML
              </span>
            </div>

            {/* Portrait Container */}
            <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900">
              <img
                src={PERSONAL_INFO.photoUrl}
                alt="Rajkumar S — AI/ML Engineer"
                loading="eager"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />

              {/* Subtle edge vignette to harmonize white studio background with dark obsidian frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_52%,rgba(7,7,11,0.55)_100%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07070b]/90 via-[#07070b]/40 to-transparent"
              />

              {/* Corner Computer Vision Targeting Brackets */}
              <div className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l-2 border-t-2 border-sky-400/80" />
              <div className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r-2 border-t-2 border-violet-400/80" />
              <div className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b-2 border-l-2 border-violet-400/80" />
              <div className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-sky-400/80" />

              {/* Bottom caption inside frame */}
              <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between">
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    Rajkumar S
                  </p>
                  <p className="font-mono text-[11px] text-sky-300">
                    Deep Learning · YOLO · NLP
                  </p>
                </div>
                <span className="rounded-lg border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-slate-200 backdrop-blur-md">
                  Chennai, IN
                </span>
              </div>
            </div>
          </div>

          {/* Floating telemetry chip */}
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-panel absolute -bottom-5 left-2 hidden rounded-2xl px-4 py-3 shadow-xl sm:block lg:-left-4"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Object Detection Dataset
            </p>
            <p className="mt-0.5 font-display text-lg font-bold text-white">
              8,000+{' '}
              <span className="text-xs font-medium text-sky-400">
                Annotated Images
              </span>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
