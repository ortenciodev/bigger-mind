'use client'

import { motion } from 'framer-motion'

export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: React.ReactNode; text?: string }) {
  return (
    <Reveal className="max-w-3xl mb-10 lg:mb-12">
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.05] text-white">{title}</h2>
      {text && <p className="mt-5 text-lg text-white/55 leading-relaxed max-w-2xl">{text}</p>}
    </Reveal>
  )
}
