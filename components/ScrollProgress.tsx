'use client'

import { motion, useScroll, useSpring } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed top-0 inset-x-0 h-0.5 origin-left bg-gradient-primary z-[60]" />
}
