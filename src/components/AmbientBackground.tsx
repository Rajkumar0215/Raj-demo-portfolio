import { motion } from 'framer-motion'

/**
 * Subtle animated ambient background with neural grid and violet/electric-blue glow orbs.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

      {/* Top-left violet orb */}
      <motion.div
        animate={{
          x: [0, 35, -20, 0],
          y: [0, 25, -15, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-32 -top-32 h-[480px] w-[480px] rounded-full bg-violet-600/15 blur-[130px]"
      />

      {/* Mid-right electric blue orb */}
      <motion.div
        animate={{
          x: [0, -40, 20, 0],
          y: [0, -30, 25, 0],
          scale: [1, 0.94, 1.06, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-40 top-1/4 h-[520px] w-[520px] rounded-full bg-blue-500/[0.12] blur-[140px]"
      />

      {/* Bottom purple accent orb */}
      <motion.div
        animate={{
          x: [0, 30, -30, 0],
          y: [0, -25, 20, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[-180px] left-1/3 h-[440px] w-[440px] rounded-full bg-purple-600/[0.12] blur-[140px]"
      />
    </div>
  )
}
