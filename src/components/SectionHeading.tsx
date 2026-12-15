import { motion } from 'framer-motion'

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: string
  highlight?: string
  description?: string
  align?: 'left' | 'center'
}

/**
 * Reusable editorial section header with monospace index and scroll-triggered reveal.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const isCentered = align === 'center'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2.5 rounded-full border border-violet-500/25 bg-violet-500/10 px-3.5 py-1 text-xs font-medium tracking-wider text-violet-300 ${
          isCentered ? 'mx-auto' : ''
        }`}
      >
        <span className="font-mono text-sky-400">{index}</span>
        <span className="h-1 w-1 rounded-full bg-violet-400" />
        <span className="uppercase">{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
        {title}{' '}
        {highlight ? (
          <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-sky-400 bg-clip-text text-transparent">
            {highlight}
          </span>
        ) : null}
      </h2>

      {description ? (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  )
}
