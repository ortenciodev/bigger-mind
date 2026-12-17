'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

// Cada bloco nasce como uma janela arredondada e se abre até a largura total conforme a rolagem.
export function Aperture({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.35'] })
  const clipPath = useTransform(scrollYProgress, [0, 1], ['inset(40px 9% 0px 9% round 56px)', 'inset(0px 0% 0px 0% round 0px)'])

  return (
    <motion.div ref={ref} style={reduce ? undefined : { clipPath }}>
      {children}
    </motion.div>
  )
}
