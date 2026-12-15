import { motion } from 'framer-motion'
import { Award, ShieldCheck } from 'lucide-react'
import { CERTIFICATIONS } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

/**
 * Staggered credential strip showcasing verified industry certifications.
 */
export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative px-4 py-24 sm:px-6 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          eyebrow="Credentials"
          title="Certifications &"
          highlight="Learning"
          description="Continuous specialization across artificial intelligence, machine learning foundations, and full-stack development."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className="glass-panel glass-panel-hover group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6"
            >
              {/* Subtle metallic hover shimmer */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${cert.accent} opacity-40 transition-opacity duration-300 group-hover:opacity-90`}
              />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-obsidian-950/75 text-sky-400">
                    <Award className="h-5 w-5" />
                  </div>
                  <ShieldCheck className="h-4 w-4 text-violet-300/80" />
                </div>

                <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-sky-300">
                  {cert.issuer}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-white">
                  {cert.title}
                </h3>
              </div>

              <div className="relative mt-6 border-t border-white/10 pt-3.5">
                <span className="font-mono text-[11px] text-slate-300">
                  {cert.domain}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
