import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, Calendar, CheckCircle2, Sparkles } from 'lucide-react'
import { EXPERIENCES } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

/**
 * Animated vertical timeline showcasing Rajkumar S.'s internship experience.
 */
export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  })

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  })

  return (
    <section id="experience" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          title="Internship"
          highlight="Timeline"
          description="Hands-on industry experience across computer vision pipelines, predictive ML modeling, Python engineering, and full-stack web delivery."
        />

        <div ref={containerRef} className="relative mt-14">
          {/* Static background spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-5 top-4 w-[2px] bg-slate-800/80 md:left-1/2 md:-translate-x-1/2"
          />

          {/* Scroll-animated glowing spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute bottom-4 left-5 top-4 w-[2px] origin-top bg-gradient-to-b from-violet-500 via-purple-400 to-sky-400 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 md:space-y-14">
            {EXPERIENCES.map((exp, idx) => {
              const isLeftDesktop = idx % 2 === 0

              return (
                <div
                  key={exp.id}
                  className="relative grid items-start gap-6 md:grid-cols-2 md:gap-12"
                >
                  {/* Timeline Node Marker */}
                  <div
                    aria-hidden="true"
                    className="absolute left-5 top-6 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-violet-400 bg-[#07070b] shadow-[0_0_16px_rgba(139,92,246,0.75)] md:left-1/2"
                  >
                    <span className="h-2 w-2 rounded-full bg-sky-400" />
                  </div>

                  {/* Card Column (alternates left/right on desktop) */}
                  <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-70px' }}
                    transition={{ duration: 0.55, delay: 0.05 }}
                    className={`pl-12 md:pl-0 ${
                      isLeftDesktop
                        ? 'md:col-start-1 md:pr-4'
                        : 'md:col-start-2 md:pl-4'
                    }`}
                  >
                    <article className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-6 sm:p-7">
                      {/* Header row */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-xs text-violet-300">
                          <Calendar className="h-3.5 w-3.5 text-sky-400" />
                          {exp.period}
                        </span>

                        <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          {exp.category}
                        </span>
                      </div>

                      {/* Role & Company */}
                      <div className="mt-4">
                        <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                          {exp.role}
                        </h3>
                        <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-sky-300">
                          <Briefcase className="h-4 w-4" />
                          <span>{exp.company}</span>
                        </p>
                      </div>

                      {/* Highlight Pill */}
                      {exp.highlight ? (
                        <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-sky-400/20 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-200">
                          <Sparkles className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                          <span>{exp.highlight}</span>
                        </div>
                      ) : null}

                      {/* Achievements List */}
                      <ul className="mt-5 space-y-2.5">
                        {exp.achievements.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Stack Tags */}
                      <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-slate-800 bg-obsidian-950/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </article>
                  </motion.div>

                  {/* Opposite Date Watermark Column on Desktop */}
                  <div
                    className={`hidden md:flex md:items-center ${
                      isLeftDesktop
                        ? 'md:col-start-2 md:justify-start md:pl-4'
                        : 'md:col-start-1 md:row-start-1 md:justify-end md:pr-4'
                    }`}
                  >
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, margin: '-70px' }}
                      transition={{ duration: 0.5, delay: 0.15 }}
                      className="rounded-2xl border border-slate-800/70 bg-obsidian-900/40 px-4 py-2.5 font-mono text-xs text-slate-400"
                    >
                      <span className="text-violet-400">0{idx + 1}</span> //{' '}
                      {exp.period}
                    </motion.div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
