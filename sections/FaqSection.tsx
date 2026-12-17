'use client'

import { Plus } from 'lucide-react'
import { SectionHeading } from '@/components/Reveal'

const faq = [
  ['Quanto custa um site ou sistema?', 'Depende do escopo. O diagnóstico é gratuito e a proposta chega em até 48h, com o valor detalhado e sem compromisso.'],
  ['O código fica comigo?', 'Sim. O código-fonte é 100% seu, entregue com documentação.'],
  ['E depois que o projeto vai ao ar?', 'Oferecemos suporte pós-lançamento para correções, manutenção e evolução.'],
  ['Minha ideia é confidencial?', 'Sim. Assinamos um acordo de confidencialidade (NDA) na primeira reunião.'],
  ['Vocês integram com o que eu já uso?', 'Sim, desde que a ferramenta permita integração. Verificamos isso no diagnóstico.'],
]

export function FaqSection() {
  return (
    <section id="duvidas" className="relative section-padding bg-dark-800">
      <div className="container-custom grid lg:grid-cols-2 gap-x-16">
        <SectionHeading eyebrow="Dúvidas" title="Antes de você perguntar" />
        <div className="divide-y divide-white/10 border-y border-white/10 self-start">
          {faq.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-white [&::-webkit-details-marker]:hidden">
                {q}
                <Plus className="w-5 h-5 shrink-0 text-primary transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-white/55 leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
