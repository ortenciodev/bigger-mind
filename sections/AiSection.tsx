'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Bot, BrainCircuit, FileSearch, Workflow } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { Spotlight } from '@/components/Spotlight'
import { Contours } from '@/components/visuals/Contours'
import { ParticleGlobe } from '@/components/visuals/ParticleGlobe'
import { getWhatsAppLink, WHATSAPP_MESSAGES } from '@/utils/whatsapp'

const solutions = [
  { icon: Workflow, title: 'Automação de processos', text: 'Triagem, lançamentos e respostas repetitivas passam a rodar sozinhos, com sua equipe revisando o que importa.' },
  { icon: Bot, title: 'Assistentes de atendimento', text: 'Atendimento no WhatsApp ou no site que tira dúvidas, qualifica contatos e passa para uma pessoa quando necessário.' },
  { icon: FileSearch, title: 'Leitura de documentos', text: 'Extraímos dados de contratos, notas e formulários e levamos direto para o seu sistema.' },
  { icon: BrainCircuit, title: 'IA dentro do seu sistema', text: 'Buscas, resumos e sugestões no software que sua equipe já usa, para decidir com mais informação.' },
]

export function AiSection() {
  const track = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  // A janela já abre grande, com o texto visível, e se expande até ocupar a tela com a rolagem.
  const clipPath = useTransform(scrollYProgress, [0, 0.8], ['inset(96px 5% 40px 5% round 56px)', 'inset(0px 0% 0px 0% round 0px)'])

  return (
    <section id="ia" className="relative">
      <div ref={track} className={reduce ? 'h-screen' : 'h-[150vh]'}>
        <div className="sticky top-0 h-screen overflow-hidden">
          <motion.div style={reduce ? undefined : { clipPath }} className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,#1b2f70,#0d1438_55%,#070d20)]">
            <Contours className="absolute inset-0 w-full h-full animate-drift" />
            <ParticleGlobe className="absolute inset-0 w-full h-full opacity-60" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_50%_50%,rgba(2,8,24,0.75),transparent)]" />
            <div className="relative h-full max-w-7xl mx-auto px-10 sm:px-12 flex flex-col items-center justify-center text-center pt-14">
              <p className="eyebrow mb-5">Desenvolvimento com IA</p>
              <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] text-white max-w-4xl">
                Sistemas inteligentes para <span className="text-gradient">trabalhar por você</span>
              </h2>
              <p className="mt-7 text-lg text-white/70 max-w-2xl leading-relaxed">
                Aplicamos inteligência artificial onde ela resolve um problema real do seu negócio, integrada aos processos e às ferramentas que você já tem.
              </p>
              <a href={getWhatsAppLink({ message: WHATSAPP_MESSAGES.ai })} target="_blank" rel="noopener noreferrer" className="btn-primary mt-9">
                Quero usar IA no meu negócio <ArrowRight className="w-4 h-4" />
              </a>
              <p className="mt-10 text-xs uppercase tracking-[0.3em] text-white/40" aria-hidden="true">Role para explorar</p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container-custom section-padding grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {solutions.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.1}>
            <Spotlight className="h-full p-7">
              <s.icon className="w-7 h-7 text-primary" />
              <h3 className="mt-5 mb-2 font-display text-lg font-bold text-white">{s.title}</h3>
              <p className="text-sm text-white/55 leading-relaxed">{s.text}</p>
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
