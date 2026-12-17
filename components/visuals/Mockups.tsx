// Ilustrações originais em código. Os dados são fictícios e só demonstram o tipo de entrega.
import { ArrowUpRight, Check, CreditCard, Database, FileText, MessageCircle, ShoppingBag, Users } from 'lucide-react'

export function BrowserFrame({ url, children, className = '' }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-white/10 bg-dark-700 overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] ${className}`}>
      <div className="flex items-center gap-1.5 px-3 h-8 border-b border-white/10 bg-dark-600">
        <i className="w-2 h-2 rounded-full bg-white/20" />
        <i className="w-2 h-2 rounded-full bg-white/20" />
        <i className="w-2 h-2 rounded-full bg-white/20" />
        <span className="ml-3 text-[10px] text-white/35 font-mono truncate">{url}</span>
      </div>
      {children}
    </div>
  )
}

export function WebsiteArt() {
  return (
    <BrowserFrame url="suaempresa.com.br">
      <div className="p-5 bg-gradient-to-br from-[#0b1b3a] to-[#1a0f3d]">
        <div className="flex justify-between items-center mb-6">
          <span className="w-16 h-2.5 rounded bg-white/70" />
          <div className="flex gap-3">
            {[0, 1, 2].map(i => <span key={i} className="w-8 h-1.5 rounded bg-white/25" />)}
          </div>
        </div>
        <div className="grid grid-cols-5 gap-4 items-center">
          <div className="col-span-3 space-y-2">
            <p className="font-display text-xl sm:text-2xl font-bold leading-tight text-white">Sua marca com presença de verdade.</p>
            <span className="block w-4/5 h-1.5 rounded bg-white/25" />
            <span className="block w-3/5 h-1.5 rounded bg-white/25" />
            <span className="inline-block mt-2 rounded-full bg-primary px-3 py-1 text-[10px] font-bold text-dark-900">Pedir orçamento</span>
          </div>
          <div className="col-span-2 aspect-square rounded-2xl bg-gradient-to-br from-primary via-blue-600 to-secondary relative overflow-hidden">
            <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full border-[14px] border-white/20" />
            <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-white/25 backdrop-blur" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 mt-5">
          {[0, 1, 2].map(i => (
            <div key={i} className="rounded-lg bg-white/[0.07] p-3 space-y-1.5">
              <span className="block w-5 h-5 rounded-md bg-primary/40" />
              <span className="block w-full h-1.5 rounded bg-white/25" />
              <span className="block w-2/3 h-1.5 rounded bg-white/15" />
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  )
}

export function PhoneArt() {
  return (
    <div className="w-full rounded-[2rem] border-4 border-dark-400 bg-dark-700 overflow-hidden shadow-[0_30px_80px_-10px_rgba(0,0,0,0.85)]">
      <div className="mx-auto mt-1.5 h-4 w-16 rounded-full bg-black" />
      <div className="p-3">
        <div className="rounded-xl h-24 bg-gradient-to-br from-fuchsia-500 to-secondary mb-3 flex items-end p-3">
          <p className="text-xs font-bold text-white leading-tight">Oferta de lançamento</p>
        </div>
        <span className="block w-full h-1.5 rounded bg-white/25 mb-1.5" />
        <span className="block w-3/4 h-1.5 rounded bg-white/15 mb-3" />
        {['Benefício claro', 'Prova e garantia', 'Um só botão'].map(t => (
          <p key={t} className="flex items-center gap-1.5 text-[10px] text-white/70 mb-1.5">
            <Check className="w-3 h-3 text-primary" /> {t}
          </p>
        ))}
        <div className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-[#25D366] py-2 text-[10px] font-bold text-white">
          <MessageCircle className="w-3 h-3" /> Chamar no WhatsApp
        </div>
      </div>
    </div>
  )
}

export function DashboardArt() {
  return (
    <BrowserFrame url="app.suaempresa.com.br/painel">
      <div className="flex text-white">
        <div className="hidden sm:flex w-12 flex-col items-center gap-3 py-4 border-r border-white/10">
          {[Database, Users, ShoppingBag, FileText].map((Icon, i) => (
            <Icon key={i} className={`w-4 h-4 ${i === 0 ? 'text-primary' : 'text-white/30'}`} />
          ))}
        </div>
        <div className="flex-1 p-4 min-w-0">
          <p className="text-xs font-semibold mb-3">Visão geral</p>
          <div className="grid grid-cols-3 gap-2 mb-3">
            {[['Pedidos', '128'], ['Clientes', '54'], ['A receber', 'R$ 18k']].map(([l, v]) => (
              <div key={l} className="rounded-lg bg-white/[0.06] p-2">
                <p className="text-[9px] text-white/40">{l}</p>
                <p className="font-display text-base font-bold">{v}</p>
              </div>
            ))}
          </div>
          <svg viewBox="0 0 300 80" className="w-full" aria-hidden="true">
            <defs>
              <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#00D4FF" stopOpacity="0.4" />
                <stop offset="1" stopColor="#00D4FF" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 66 C30 60 45 40 75 46 S125 62 150 40 S205 34 225 24 S275 22 300 8 V80 H0Z" fill="url(#area)" />
            <path d="M0 66 C30 60 45 40 75 46 S125 62 150 40 S205 34 225 24 S275 22 300 8" fill="none" stroke="#00D4FF" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </BrowserFrame>
  )
}

export function IntegrationArt() {
  const nodes = [
    { x: 'left-0 top-2', icon: CreditCard, label: 'Pagamentos' },
    { x: 'right-0 top-2', icon: MessageCircle, label: 'WhatsApp' },
    { x: 'left-0 bottom-2', icon: Database, label: 'ERP' },
    { x: 'right-0 bottom-2', icon: Users, label: 'CRM' },
  ]
  return (
    <div className="relative h-48">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {['M15 20 C40 20 30 50 50 50', 'M85 20 C60 20 70 50 50 50', 'M15 80 C40 80 30 50 50 50', 'M85 80 C60 80 70 50 50 50'].map(d => (
          <path key={d} d={d} fill="none" stroke="#00D4FF" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" className="animate-dash" />
        ))}
      </svg>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow-lg">
        <ArrowUpRight className="w-7 h-7 text-white" />
      </div>
      {nodes.map(n => (
        <div key={n.label} className={`absolute ${n.x} flex items-center gap-2 rounded-lg border border-white/10 bg-dark-600 px-3 py-2`}>
          <n.icon className="w-3.5 h-3.5 text-primary" />
          <span className="text-[11px] text-white/80">{n.label}</span>
        </div>
      ))}
    </div>
  )
}

export function CodeArt() {
  const lines: [string, string][][] = [
    [['export async function ', 'text-fuchsia-400'], ['criarPedido', 'text-primary'], ['(dados) {', 'text-white/60']],
    [['  const cliente = ', 'text-white/60'], ['await ', 'text-fuchsia-400'], ['validar(dados)', 'text-white/80']],
    [['  const pedido = ', 'text-white/60'], ['await ', 'text-fuchsia-400'], ['salvar(cliente)', 'text-white/80']],
    [['  await ', 'text-fuchsia-400'], ["avisar(cliente, 'confirmado')", 'text-emerald-400']],
    [['  return ', 'text-fuchsia-400'], ['pedido', 'text-white/80']],
    [['}', 'text-white/60']],
  ]
  return (
    <BrowserFrame url="pedidos.ts">
      <pre className="p-4 text-[11px] leading-6 font-mono overflow-hidden">
        {lines.map((line, i) => (
          <div key={i}>
            <span className="text-white/20 mr-3">{i + 1}</span>
            {line.map(([t, c]) => <span key={t} className={c}>{t}</span>)}
          </div>
        ))}
      </pre>
    </BrowserFrame>
  )
}
