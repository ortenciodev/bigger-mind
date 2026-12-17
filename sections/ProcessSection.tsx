'use client'

import { Reveal, SectionHeading } from '@/components/Reveal'

const steps = [
  ['Diagnóstico', 'Uma conversa gratuita para entender seu negócio, seu cliente e o que precisa vender.'],
  ['Proposta', 'Escopo, prazo e investimento por escrito, sem taxas escondidas.'],
  ['Construção', 'Você acompanha as entregas e ajusta o rumo antes de publicar.'],
  ['Lançamento', 'Colocamos no ar, entregamos o código e seguimos com suporte.'],
]

export function ProcessSection() {
  return (
    <section id="processo" className="relative section-padding">
      <div className="container-custom">
        <SectionHeading eyebrow="Como funciona" title="Do primeiro contato ao site no ar" />
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map(([title, text], i) => (
            <li key={title}>
              <Reveal delay={i * 0.1} className="h-full">
                <div className="card h-full p-7">
                  <span className="font-display text-5xl font-bold text-gradient">0{i + 1}</span>
                  <h3 className="mt-6 mb-2 text-lg font-bold text-white">{title}</h3>
                  <p className="text-sm text-white/55 leading-relaxed">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
