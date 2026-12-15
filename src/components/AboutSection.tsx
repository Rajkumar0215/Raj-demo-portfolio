import { motion } from 'framer-motion'
import { BrainCircuit, Cpu, Eye, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { EDUCATION, PERSONAL_INFO } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

const DISCIPLINE_PILLARS = [
  {
    icon: Eye,
    title: 'Computer Vision & YOLO',
    detail:
      'Dataset auditing (8,000+ images), bounding-box annotation workflows, and real-time object detection with OpenCV & YOLO.',
    accent: 'text-sky-400 border-sky-500/25 bg-sky-500/10',
  },
  {
    icon: BrainCircuit,
    title: 'Deep Learning & NLP',
    detail:
      'Predictive modeling, feature engineering, LLM extraction, RAG concepts, and automated candidate evaluation pipelines.',
    accent: 'text-violet-400 border-violet-500/25 bg-violet-500/10',
  },
  {
    icon: Cpu,
    title: 'End-to-End AI Engineering',
    detail:
      'Bridging trained models with FastAPI, Flask, React, TypeScript, and modern databases for production-ready AI apps.',
    accent: 'text-purple-400 border-purple-500/25 bg-purple-500/10',
  },
]

/**
 * Asymmetrical About & Education section combining Rajkumar S.'s resume summary,
 * three engineering pillars, and an architectural academic credential card.
 */
export function AboutSection() {
  return (
    <section id="about" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Architecting Practical"
          highlight="AI & Vision Systems"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Professional Summary + Core Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between gap-8 lg:col-span-7"
          >
            <div className="glass-panel rounded-3xl p-7 sm:p-9">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-violet-300">
                <Sparkles className="h-4 w-4 text-sky-400" />
                <span>Professional Summary</span>
              </div>
              <p className="text-base leading-relaxed text-slate-200 sm:text-lg sm:leading-8">
                {PERSONAL_INFO.summary}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {DISCIPLINE_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="glass-panel glass-panel-hover rounded-2xl p-5"
                  >
                    <div
                      className={`mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl border ${pillar.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-sm font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {pillar.detail}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Right: Architectural Academic Credential Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <div className="glass-panel relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 sm:p-9">
              {/* Decorative top accent */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-500 via-purple-400 to-sky-400"
              />
              <div
                aria-hidden="true"
                className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-violet-600/15 blur-3xl"
              />

              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-xs text-sky-300">
                    <GraduationCap className="h-3.5 w-3.5" />
                    EDUCATION
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    Class of {EDUCATION.expectedGraduation}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold leading-snug text-white">
                  {EDUCATION.institution}
                </h3>
                <p className="mt-2 text-base font-medium text-violet-300">
                  {EDUCATION.degree}
                </p>

                <div className="mt-4 inline-flex items-center gap-2 text-sm text-slate-400">
                  <MapPin className="h-4 w-4 text-sky-400" />
                  <span>{EDUCATION.location}</span>
                </div>
              </div>

              {/* Key Academic Metrics */}
              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-800/80 pt-6">
                <div className="rounded-2xl border border-slate-800 bg-obsidian-950/70 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Current CGPA
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-white">
                    {EDUCATION.cgpa}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-obsidian-950/70 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Graduation
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-sky-300">
                    Expected {EDUCATION.expectedGraduation}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
