'use client'

import { ArrowRight } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/Reveal'
import { Spotlight } from '@/components/Spotlight'
import { CodeArt, DashboardArt, IntegrationArt, PhoneArt, WebsiteArt } from '@/components/visuals/Mockups'
import { getWhatsAppLink, WHATSAPP_MESSAGES } from '@/utils/whatsapp'

const services = [
  {
    title: 'Criação de Websites',
    text: 'Sites institucionais rápidos, responsivos e preparados para o Google, que passam confiança logo no primeiro acesso.',
    message: WHATSAPP_MESSAGES.website,
    span: 'lg:col-span-4',
    art: <div className="max-w-md mx-auto"><WebsiteArt /></div>,
  },
  {
    title: 'Landing Pages',
    text: 'Uma página, um objetivo: captar contatos e vender nas suas campanhas.',
    message: WHATSAPP_MESSAGES.landing,
    span: 'lg:col-span-2',
    art: <div className="w-40 mx-auto -mb-24"><PhoneArt /></div>,
  },
  {
    title: 'Sistemas',
    text: 'ERPs, CRMs e painéis de gestão sob medida para tirar sua operação das planilhas.',
    message: WHATSAPP_MESSAGES.erp,
    span: 'lg:col-span-3',
    art: <DashboardArt />,
  },
  {
    title: 'Integrações',
    text: 'Conectamos pagamentos, WhatsApp, ERP e CRM para as informações circularem sozinhas.',
    message: WHATSAPP_MESSAGES.integration,
    span: 'lg:col-span-3',
    art: <IntegrationArt />,
  },
  {
    title: 'Desenvolvimento de Software',
    text: 'Aplicações web e APIs do zero, com arquitetura preparada para crescer junto com o negócio.',
    message: WHATSAPP_MESSAGES.software,
    span: 'lg:col-span-6',
    art: <div className="max-w-xl mx-auto"><CodeArt /></div>,
    wide: true,
  },
]

export function ServicesSection() {
  return (
    <section id="servicos" className="relative section-padding">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Serviços"
          title={<>Tudo o que seu negócio precisa <span className="text-gradient">no digital</span></>}
          text="Do primeiro site ao sistema que roda a operação inteira, com um só time."
        />
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-5">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 0.1} className={s.span}>
              <Spotlight className={`group h-full overflow-hidden flex flex-col ${s.wide ? 'lg:flex-row lg:items-center' : ''}`}>
                <div className={`p-7 sm:p-9 ${s.wide ? 'lg:w-1/2' : ''}`}>
                  <h3 className="font-display text-2xl font-bold text-white mb-3">{s.title}</h3>
                  <p className="text-white/55 leading-relaxed mb-5">{s.text}</p>
                  <a href={getWhatsAppLink({ message: s.message })} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
                    Quero um orçamento <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
                <div className={`mt-auto px-6 pb-6 ${s.wide ? 'lg:w-1/2 lg:mt-0 lg:pt-6' : ''}`} aria-hidden="true">{s.art}</div>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
