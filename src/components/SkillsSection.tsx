import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Activity,
  BarChart3,
  Bot,
  Box,
  Brain,
  Code2,
  Cpu,
  Database,
  Eye,
  FileSpreadsheet,
  GitBranch,
  Globe,
  Layers,
  MessageSquareText,
  Network,
  PieChart,
  Scan,
  Server,
  Sparkles,
  Tag,
  Terminal,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  'ai-ml': Brain,
  programming: Terminal,
  'data-analytics': BarChart3,
  databases: Database,
  'dev-tools': Wrench,
}

const SKILL_ICON_MAP: Record<string, LucideIcon> = {
  Python: Terminal,
  C: Code2,
  Django: Server,
  'Machine Learning': Brain,
  'Deep Learning': Network,
  'Computer Vision': Eye,
  YOLO: Scan,
  'Object Detection': Scan,
  NLP: MessageSquareText,
  LLM: Bot,
  RAG: Sparkles,
  OpenCV: Eye,
  TensorFlow: Cpu,
  'Scikit-learn': Activity,
  'Power BI': PieChart,
  'Microsoft Excel': FileSpreadsheet,
  'Data Analysis': BarChart3,
  'Data Visualization': Activity,
  MySQL: Database,
  MongoDB: Layers,
  Snowflake: Database,
  Oracle: Database,
  React: Globe,
  TypeScript: Code2,
  JavaScript: Code2,
  HTML: Globe,
  CSS: Sparkles,
  FastAPI: Zap,
  Flask: Server,
  Git: GitBranch,
  Docker: Box,
  Supabase: Database,
  WebSocket: Network,
  LabelImg: Tag,
}

const ACCENT_STYLES: Record<
  SkillCategory['accent'],
  {
    badge: string
    iconBox: string
    chipHover: string
    glow: string
  }
> = {
  violet: {
    badge: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
    iconBox: 'border-violet-500/30 bg-violet-500/15 text-violet-300',
    chipHover: 'hover:border-violet-400/60 hover:bg-violet-500/15 hover:text-white',
    glow: 'from-violet-600/15 via-transparent to-transparent',
  },
  blue: {
    badge: 'border-blue-500/30 bg-blue-500/10 text-blue-300',
    iconBox: 'border-blue-500/30 bg-blue-500/15 text-blue-300',
    chipHover: 'hover:border-blue-400/60 hover:bg-blue-500/15 hover:text-white',
    glow: 'from-blue-600/15 via-transparent to-transparent',
  },
  cyan: {
    badge: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
    iconBox: 'border-sky-500/30 bg-sky-500/15 text-sky-300',
    chipHover: 'hover:border-sky-400/60 hover:bg-sky-500/15 hover:text-white',
    glow: 'from-sky-500/15 via-transparent to-transparent',
  },
  purple: {
    badge: 'border-purple-500/30 bg-purple-500/10 text-purple-300',
    iconBox: 'border-purple-500/30 bg-purple-500/15 text-purple-300',
    chipHover: 'hover:border-purple-400/60 hover:bg-purple-500/15 hover:text-white',
    glow: 'from-purple-600/15 via-transparent to-transparent',
  },
  indigo: {
    badge: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300',
    iconBox: 'border-indigo-500/30 bg-indigo-500/15 text-indigo-300',
    chipHover: 'hover:border-indigo-400/60 hover:bg-indigo-500/15 hover:text-white',
    glow: 'from-indigo-500/15 via-transparent to-transparent',
  },
}

/**
 * Interactive Technical Skills matrix with category filtering and bento cards.
 * Displays exact technical stack items without invented proficiency percentages.
 */
export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory)

  return (
    <section id="skills" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="02"
            eyebrow="Technical Skills"
            title="Full-Spectrum"
            highlight="Engineering Stack"
            description="Technologies spanning computer vision, deep learning, analytics, databases, and full-stack deployment."
          />

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter technical skills by domain"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'text-white'
                  : 'border border-slate-800 bg-obsidian-900/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              {selectedCategory === 'all' && (
                <motion.span
                  layoutId="skills-filter-pill"
                  className="absolute inset-0 -z-10 rounded-xl border border-violet-500/40 bg-violet-600/25"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                />
              )}
              All Domains
            </button>

            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'text-white'
                      : 'border border-slate-800 bg-obsidian-900/60 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      className="absolute inset-0 -z-10 rounded-xl border border-violet-500/40 bg-violet-600/25"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                  {category.shortLabel}
                </button>
              )
            })}
          </div>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {visibleCategories.map((category, index) => {
            const CategoryIcon = CATEGORY_ICONS[category.id] ?? Cpu
            const style = ACCENT_STYLES[category.accent]

            // Give AI/ML and Development & Tools wider bento spans when viewing all
            const spanClass =
              selectedCategory !== 'all'
                ? 'md:col-span-2 lg:col-span-6'
                : category.id === 'ai-ml'
                  ? 'lg:col-span-4'
                  : category.id === 'programming'
                    ? 'lg:col-span-2'
                    : category.id === 'data-analytics'
                      ? 'lg:col-span-3'
                      : category.id === 'databases'
                        ? 'lg:col-span-3'
                        : 'md:col-span-2 lg:col-span-6'

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className={`glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-6 sm:p-7 ${spanClass}`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${style.glow}`}
                />

                <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${style.iconBox}`}
                    >
                      <CategoryIcon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`self-start rounded-full border px-3 py-1 font-mono text-[11px] sm:self-center ${style.badge}`}
                  >
                    {category.skills.length} Technologies
                  </span>
                </div>

                {/* Interactive Skill Chips */}
                <div className="relative mt-6 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => {
                    const SkillIcon = SKILL_ICON_MAP[skill.name] ?? Code2
                    return (
                      <motion.div
                        key={skill.name}
                        whileHover={{ y: -2, scale: 1.03 }}
                        transition={{ duration: 0.18 }}
                        className={`inline-flex cursor-default items-center gap-2 rounded-xl border border-slate-800/90 bg-obsidian-950/75 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors sm:text-sm ${style.chipHover}`}
                      >
                        <SkillIcon className="h-3.5 w-3.5 text-slate-400" />
                        <span>{skill.name}</span>
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
