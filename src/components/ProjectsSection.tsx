import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ExternalLink,
  FileSearch,
  FolderGit2,
  MessageSquareCode,
  Sparkles,
} from 'lucide-react'
import { PROJECTS, type ProjectItem } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

function ProjectArchitecturePreview({
  type,
}: {
  type: ProjectItem['architectureType']
}) {
  if (type === 'interview') {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-obsidian-950/90 p-5">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
          <div className="flex items-center gap-2 font-mono text-[11px] text-sky-300">
            <MessageSquareCode className="h-4 w-4" />
            <span>INTERVIEW_EVAL_PIPELINE</span>
          </div>
          <span className="rounded-full bg-violet-500/15 px-2.5 py-0.5 font-mono text-[10px] text-violet-300">
            FastAPI + React
          </span>
        </div>

        <div className="mt-4 space-y-3">
          <div className="rounded-xl border border-slate-800 bg-obsidian-900/90 p-3.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              01 · Candidate Response Input
            </p>
            <p className="mt-1 text-xs text-slate-200">
              Interactive online interview session captured for NLP assessment
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-violet-500/25 bg-violet-500/10 p-3">
              <p className="font-mono text-[10px] text-violet-300">
                NLP Relevance
              </p>
              <p className="mt-1 text-xs font-medium text-white">
                Semantic Scoring
              </p>
            </div>
            <div className="rounded-xl border border-sky-500/25 bg-sky-500/10 p-3">
              <p className="font-mono text-[10px] text-sky-300">
                Communication
              </p>
              <p className="mt-1 text-xs font-medium text-white">
                Quality Analysis
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-obsidian-900/80 px-3.5 py-2.5 font-mono text-[11px] text-slate-300">
            <span>Output: Automated Evaluation Report</span>
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-obsidian-950/90 p-5">
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] text-violet-300">
          <Bot className="h-4 w-4" />
          <span>AGENTIC_SCREENING_FLOW</span>
        </div>
        <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 font-mono text-[10px] text-sky-300">
          NLP + LLM
        </span>
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-obsidian-900/90 p-3.5">
          <FileSearch className="h-5 w-5 shrink-0 text-sky-400" />
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              01 · Entity Extraction
            </p>
            <p className="mt-0.5 text-xs text-slate-200">
              Skills, education &amp; experience parsed via NLP + LLMs
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-purple-500/25 bg-purple-500/10 p-3.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-purple-300">
            02 · Agentic Comparison Workflow
          </p>
          <p className="mt-1 text-xs text-slate-200">
            Matches candidate profiles against job requirements &amp; shortlists
          </p>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-obsidian-900/80 px-3.5 py-2.5 font-mono text-[11px] text-slate-300">
          <span>Output: Relevance-Based Insights</span>
          <Sparkles className="h-3.5 w-3.5 text-violet-400" />
        </div>
      </div>
    </div>
  )
}

/**
 * Case-study style featured Projects showcase with interactive architecture previews
 * and explicit placeholder slots for GitHub and Live Demo links (no fabricated URLs).
 */
export function ProjectsSection() {
  return (
    <section id="projects" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          eyebrow="Featured Work"
          title="Selected AI"
          highlight="Projects"
          description="Applied AI engineering combining NLP, large language models, machine learning, and modern web interfaces."
        />

        <div className="mt-14 space-y-10">
          {PROJECTS.map((project, idx) => {
            const reverseOrder = idx % 2 === 1

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.6 }}
                className="glass-panel glass-panel-hover group relative overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10"
              >
                {/* Ambient corner glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-violet-600/[0.12] blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Details Column */}
                  <div
                    className={`lg:col-span-7 ${
                      reverseOrder ? 'lg:order-2' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-sky-400">
                        PROJECT 0{idx + 1}
                      </span>
                      <span className="h-px flex-1 bg-slate-800" />
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-violet-300">
                      {project.tagline}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {project.description.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300 sm:text-base"
                        >
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-sky-400" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Badges */}
                    <div className="mt-7 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-violet-500/25 bg-violet-500/10 px-3 py-1.5 font-mono text-xs text-violet-200 transition-colors hover:border-sky-400/50 hover:text-white"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Repository & Live Demo Link Slots (No invented URLs) */}
                    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-6">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-obsidian-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-violet-400"
                        >
                          <FolderGit2 className="h-4 w-4 text-violet-400" />
                          <span>View on GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span
                          role="button"
                          aria-disabled="true"
                          title="GitHub repository URL not yet linked"
                          className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-dashed border-slate-700/80 bg-obsidian-950/60 px-4 py-2.5 text-xs font-medium text-slate-400"
                        >
                          <FolderGit2 className="h-4 w-4 text-slate-500" />
                          <span>GitHub Repo · Link Pending</span>
                        </span>
                      )}

                      {project.liveDemoUrl ? (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2.5 text-xs font-semibold text-white"
                        >
                          <ExternalLink className="h-4 w-4" />
                          <span>Live Demo</span>
                        </a>
                      ) : (
                        <span
                          role="button"
                          aria-disabled="true"
                          title="Live deployment URL not yet linked"
                          className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-dashed border-slate-700/80 bg-obsidian-950/60 px-4 py-2.5 text-xs font-medium text-slate-400"
                        >
                          <ExternalLink className="h-4 w-4 text-slate-500" />
                          <span>Live Demo · Coming Soon</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Architecture Visual Column */}
                  <div
                    className={`lg:col-span-5 ${
                      reverseOrder ? 'lg:order-1' : ''
                    }`}
                  >
                    <ProjectArchitecturePreview
                      type={project.architectureType}
                    />
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
