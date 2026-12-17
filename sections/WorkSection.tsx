'use client'

import Image from 'next/image'
import { ArrowUpRight, Check } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { BrowserFrame } from '@/components/visuals/Mockups'

export function WorkSection() {
  return (
    <section id="trabalhos" className="relative section-padding bg-dark-800">
      <div className="container-custom grid lg:grid-cols-[5fr_6fr] gap-10 lg:gap-16 items-center">
        <Reveal>
          <p className="eyebrow mb-4">Trabalho no ar</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-white">Jogadeira Esportes na Areia.</h2>
          <p className="mt-4 text-white/60 leading-relaxed">Centro de futevôlei em Curitiba.</p>
          <ul className="mt-6 space-y-3 text-sm text-white/75">
            {['Planos, aluguel de quadra e informações gerais do seu negócio ou serviço', 'Versão pensada para o celular', 'Contato direto pelo WhatsApp', 'Sorteador de duplas', 'Página de sugestões via QR code'].map(t => (
              <li key={t} className="flex items-center gap-3"><Check className="w-4 h-4 shrink-0 text-primary" />{t}</li>
            ))}
          </ul>
          <a href="https://jogadeiraesportesnaareia.com.br" target="_blank" rel="noopener noreferrer" className="btn-ghost mt-8">
            Visitar o site <ArrowUpRight className="w-4 h-4" />
          </a>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="relative max-w-md mx-auto pb-6 pr-6">
            <div className="absolute inset-10 bg-amber-400/20 blur-[90px]" />
            <BrowserFrame url="jogadeiraesportesnaareia.com.br" className="relative">
              <Image src="/trabalhos/jogadeira.png" alt="Página inicial do site da Jogadeira Esportes na Areia" width={1440} height={900} className="w-full h-auto" />
            </BrowserFrame>
            <div className="absolute right-0 bottom-0 w-[24%] rounded-2xl border-[3px] border-dark-400 overflow-hidden shadow-card-hover">
              <Image src="/trabalhos/jogadeira-mobile.png" alt="Versão para celular do site da Jogadeira" width={500} height={1000} className="w-full h-auto" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
