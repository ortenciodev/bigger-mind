'use client'

import Image from 'next/image'
import { Code2, GraduationCap, CalendarDays } from 'lucide-react'
import { Reveal } from '@/components/Reveal'

const facts = [
  { icon: CalendarDays, title: 'Desde 2005', text: 'Atuando na área de tecnologia' },
  { icon: GraduationCap, title: 'Pós-graduado', text: 'Em Desenvolvimento Full Stack' },
  { icon: Code2, title: 'Fundador', text: 'À frente da BIGGER MIND' },
]

export function AboutSection() {
  return (
    <section id="sobre" className="relative section-padding">
      <div className="container-custom grid lg:grid-cols-[5fr_6fr] gap-10 lg:gap-16 items-center">
        <Reveal>
          <div className="relative w-full max-w-sm mx-auto">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-primary opacity-30 blur-2xl" />
            <div className="relative rounded-3xl p-px bg-gradient-primary">
              <Image src="/equipe/tiago-ortencio.webp" alt="Tiago Ortencio, Fundador da BIGGER MIND" width={1121} height={1144} className="w-full h-auto rounded-[calc(1.5rem-1px)]" />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="eyebrow mb-4">Quem está à frente</p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">Tiago Ortencio</h2>
          <p className="mt-2 text-lg text-gradient font-semibold">Fundador da BIGGER MIND</p>
          <p className="mt-5 text-lg text-white/60 leading-relaxed max-w-xl">
            Profissional de tecnologia desde 2005, Graduado em Gestão de TI e Pós-Graduado em Desenvolvimento Full Stack.
          </p>
          <ul className="mt-8 grid sm:grid-cols-3 gap-4">
            {facts.map(f => (
              <li key={f.title} className="card p-5">
                <f.icon className="w-5 h-5 text-primary" />
                <p className="mt-3 font-display font-bold text-white">{f.title}</p>
                <p className="mt-1 text-sm text-white/55">{f.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
