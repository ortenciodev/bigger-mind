'use client'

import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { getWhatsAppLink } from '@/utils/whatsapp'

// [nome completo, nome curto para telas estreitas]
const needs = [
  ['Website', 'Site'],
  ['Landing page', 'Landing'],
  ['Sistema', 'Sistema'],
  ['Integração', 'Integração'],
  ['Software sob medida', 'Software'],
]

export function CTASection() {
  const [name, setName] = useState('')
  const [need, setNeed] = useState(needs[0][0])

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    const message = `Olá! Meu nome é ${name.trim()} e quero um diagnóstico gratuito. Preciso de: ${need}.`
    window.open(getWhatsAppLink({ message }), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="orcamento" className="relative section-padding">
      <div className="container-custom">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 px-3 py-7 sm:p-12 lg:p-12 xl:p-16 grid lg:grid-cols-[5fr_6fr] gap-10 items-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-dark-600 to-secondary/30" />
            <div className="relative">
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.05] text-white">
                Seu próximo cliente está procurando agora.
              </h2>
              <p className="mt-5 text-lg text-white/65">Conte o que precisa. A conversa continua no WhatsApp, sem cadastro e sem compromisso.</p>
            </div>
            <form onSubmit={send} className="relative rounded-2xl bg-dark-900/70 border border-white/10 p-4 sm:p-7 backdrop-blur">
              <label htmlFor="nome" className="block text-sm font-semibold text-white/80 mb-2">Seu nome</label>
              <input id="nome" required value={name} onChange={e => setName(e.target.value)} autoComplete="name" className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-white outline-none focus:border-primary" />
              <fieldset className="mt-5">
                <legend className="text-sm font-semibold text-white/80 mb-3">Do que você precisa?</legend>
                <div className="flex gap-1 sm:gap-1.5">
                  {needs.map(([full, short]) => (
                    <button key={full} type="button" aria-label={full} aria-pressed={need === full} onClick={() => setNeed(full)} className={`flex-auto whitespace-nowrap rounded-full border px-1.5 py-2.5 text-[10px] sm:text-xs transition-colors ${need === full ? 'border-primary bg-primary text-dark-900 font-semibold' : 'border-white/15 text-white/70 hover:border-white/40'}`}>
                      <span className="sm:hidden lg:inline xl:hidden">{short}</span>
                      <span className="hidden sm:inline lg:hidden xl:inline">{full}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
              <button type="submit" className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#20BC5C] py-4 font-bold text-white transition-colors">
                <MessageCircle className="w-5 h-5" /> Continuar no WhatsApp
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
