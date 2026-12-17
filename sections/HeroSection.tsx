'use client'

import { Fragment, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Check, MessageCircle } from 'lucide-react'
import { DashboardArt, PhoneArt, WebsiteArt } from '@/components/visuals/Mockups'
import { ParticleGlobe } from '@/components/visuals/ParticleGlobe'
import { getWhatsAppLink, WHATSAPP_MESSAGES } from '@/utils/whatsapp'

const ease = [0.22, 1, 0.36, 1]
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
})

const headline = ['Tecnologia', 'que', 'gera', 'resultados', 'reais']

export function HeroSection() {
  const stage = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start end', 'center center'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 28, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.9, 1])

  return (
    <section id="hero" className="relative overflow-hidden pt-32 lg:pt-40 pb-24">
      <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="aurora" />
      <ParticleGlobe className="absolute inset-x-0 top-0 w-full h-[760px] opacity-70 [mask-image:linear-gradient(black_65%,transparent)]" />
      <div className="absolute inset-x-0 top-0 h-[760px] bg-[radial-gradient(ellipse_45%_40%_at_50%_45%,rgba(2,8,24,0.85),transparent)]" />

      <div className="relative container-custom text-center">
        <motion.p {...rise(0)} className="inline-flex items-center gap-2.5 rounded-full border border-primary/30 bg-dark-900/60 backdrop-blur px-4 sm:px-5 py-2 eyebrow !tracking-[0.1em] sm:!tracking-[0.25em] !text-[10px] sm:!text-xs whitespace-nowrap mb-7">
          <span className="relative flex w-2 h-2">
            <span className="absolute inset-0 rounded-full bg-primary animate-ping" />
            <span className="relative w-2 h-2 rounded-full bg-primary" />
          </span>
          Software Engineering Company
        </motion.p>

        <h1 className="font-display font-bold tracking-tight text-white text-[2.6rem] leading-[1.08] sm:text-6xl lg:text-7xl max-w-5xl mx-auto">
          {headline.map((word, i) => (
            <Fragment key={word}>
            <motion.span className="inline-block" initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.8, delay: 0.1 + i * 0.08, ease }}>
              {word}
            </motion.span>{' '}
            </Fragment>
          ))}
          <motion.span className="inline-block text-shine pb-2" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.6, ease }}>
            para o seu negócio
          </motion.span>
        </h1>

        <motion.p {...rise(0.7)} className="mt-10 text-lg sm:text-xl text-white/70 max-w-4xl mx-auto leading-loose text-balance">
          Projetamos e desenvolvemos websites, landing pages, sistemas e integrações sob medida, com engenharia e design para transformar visitas em clientes.
        </motion.p>

        <motion.div {...rise(0.8)} className="mt-12 flex flex-col sm:flex-row gap-3 justify-center">
          <a href={getWhatsAppLink({ message: WHATSAPP_MESSAGES.cta })} target="_blank" rel="noopener noreferrer" className="btn-primary text-center text-sm sm:text-base !px-5 sm:!px-7">
            <MessageCircle className="w-5 h-5 shrink-0" /> Entre em contato para entendermos sua necessidade <ArrowRight className="w-4 h-4 shrink-0 hidden sm:block" />
          </a>
          <a href="#trabalhos" className="btn-ghost backdrop-blur">Veja o que criamos</a>
        </motion.div>

        <motion.ul {...rise(0.9)} className="mt-7 flex flex-wrap justify-center gap-x-7 gap-y-2 text-sm text-white/55">
          {['Sem compromisso', 'Proposta em até 48h', 'Código-fonte 100% seu'].map(t => (
            <li key={t} className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" />{t}</li>
          ))}
        </motion.ul>

        <div ref={stage} className="relative mt-20 max-w-5xl mx-auto text-left [perspective:1400px]" aria-hidden="true">
          <motion.div style={{ rotateX, scale, transformStyle: 'preserve-3d' }} className="relative">
            <div className="absolute -inset-x-10 top-10 bottom-0 bg-gradient-primary opacity-25 blur-[90px]" />
            <div className="relative lg:w-[78%] lg:mx-auto beam">
              <DashboardArt />
            </div>
            <div className="hidden md:block absolute -left-4 -bottom-12 w-[42%] animate-float-slow">
              <WebsiteArt />
            </div>
            <div className="hidden sm:block absolute -right-2 -bottom-16 w-44 lg:w-52 animate-float">
              <PhoneArt />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
