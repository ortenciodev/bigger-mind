'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const DURATION = 4500 // tempo mínimo para acompanhar a contagem
const HOLD = 700 // pausa em 100%

// Script embutido no HTML: a contagem começa antes do React carregar. Número e barra usam o mesmo valor,
// sem contador em CSS, que pisca em navegadores de celular.
const COUNTER = `(function(){
  var d=${DURATION},s=performance.now(),last=-1;
  var n=document.getElementById('intro-count'),b=document.getElementById('intro-bar'),l=document.getElementById('intro-step');
  window.__introStart=s;
  function tick(){
    if(!n.isConnected)return;
    var t=Math.min((performance.now()-s)/d,1),p=Math.floor(t*100);
    b.style.transform='scaleX('+t+')';
    if(p!==last){
      last=p;
      n.textContent=p+'%';
      l.textContent=p<28?'iniciando ambiente':p<55?'compilando interface':p<82?'conectando integrações':p<100?'publicando':'pronto';
    }
    if(t<1)requestAnimationFrame(tick);
  }
  tick();
})()`

// Partículas soltas se organizam até formar o nome da empresa, como um código sendo compilado.
export function LoadingScreen() {
  const ref = useRef<HTMLCanvasElement>(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    // Com "reduzir movimento" ativo, a contagem continua e só o voo das partículas é desligado.
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) {
      setVisible(false)
      return
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = window.innerWidth
    const h = window.innerHeight
    canvas.width = w * dpr
    canvas.height = h * dpr

    // Desenha o nome fora da tela e usa os pixels como destino das partículas.
    const off = document.createElement('canvas')
    off.width = w
    off.height = h
    const o = off.getContext('2d', { willReadFrequently: true })!
    // O nome fica sempre em uma linha: no celular a letra diminui até caber na largura.
    const small = w < 640
    o.font = '800 100px system-ui, sans-serif'
    const size = Math.min((w * 0.86 * 100) / o.measureText('BIGGER MIND').width, 120)
    o.font = `800 ${size}px system-ui, sans-serif`
    o.textAlign = 'center'
    o.textBaseline = 'middle'
    o.fillStyle = '#fff'
    o.fillText('BIGGER MIND', w / 2, h / 2)
    const pixels = o.getImageData(0, 0, w, h).data
    const gap = small ? 3 : 5
    const dots: { x: number; y: number; sx: number; sy: number; lag: number }[] = []
    for (let y = 0; y < h; y += gap)
      for (let x = 0; x < w; x += gap)
        if (pixels[(y * w + x) * 4 + 3] > 128) {
          const angle = Math.random() * Math.PI * 2
          const far = Math.max(w, h) * (0.3 + Math.random() * 0.5)
          dots.push({ x, y, sx: w / 2 + Math.cos(angle) * far, sy: h / 2 + Math.sin(angle) * far, lag: (x / w) * 0.25 + Math.random() * 0.1 })
        }

    let frame = 0
    let done: ReturnType<typeof setTimeout>
    const start = performance.now()
    // Momento em que a contagem chega a 100%.
    const countEnd = ((window as { __introStart?: number }).__introStart ?? start) + DURATION
    const duration = Math.max(countEnd - start, 1800)
    const finish = () => {
      // Só sai depois da contagem terminar e da página carregar.
      if (performance.now() >= countEnd + HOLD && document.readyState === 'complete') setVisible(false)
      else done = setTimeout(finish, 100)
    }
    const draw = (now: number) => {
      const t = Math.min(Math.max((now - start) / duration, 0), 1)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      for (const d of dots) {
        const k = still ? 1 : Math.min(Math.max((t * 1.35 - d.lag) / 0.75, 0), 1)
        const e = 1 - Math.pow(1 - k, 4)
        const x = d.sx + (d.x - d.sx) * e
        const y = d.sy + (d.y - d.sy) * e
        const hue = 190 + (d.x / w) * 75
        ctx.fillStyle = `hsla(${hue}, 100%, 64%, ${0.25 + e * 0.75})`
        ctx.fillRect(x, y, small ? 1.9 : 2.4, small ? 1.9 : 2.4)
      }
      if (t < 1) frame = requestAnimationFrame(draw)
      else finish()
    }
    frame = requestAnimationFrame(draw)

    document.body.style.overflow = 'hidden'
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(done)
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    if (!visible) document.body.style.overflow = ''
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          data-intro
          onClick={() => setVisible(false)}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          style={{ clipPath: 'inset(0 0 0% 0)' }}
          className="fixed inset-0 z-[9999] bg-dark-900"
        >
          <div className="absolute inset-0 bg-grid-pattern" />
          <canvas ref={ref} aria-hidden="true" className="absolute inset-0 w-full h-full" />
          <p className="absolute inset-x-0 top-[calc(50%+min(8vw,84px))] text-center whitespace-nowrap uppercase text-white/70 text-[10px] sm:text-sm tracking-[0.18em] sm:tracking-[0.35em]">
            Software Engineering Company
          </p>
          <div className="absolute inset-x-0 bottom-[14%] mx-auto w-72 font-mono text-xs text-white/50" role="status" aria-label="Carregando">
            <div className="flex justify-between mb-2">
              <span><span className="text-primary">&gt;</span> <span id="intro-step" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: 'iniciando ambiente' }} /></span>
              <span id="intro-count" className="text-primary tabular-nums" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: '0%' }} />
            </div>
            <div className="h-px bg-white/10">
              <div id="intro-bar" className="h-px w-full origin-left bg-gradient-primary" style={{ transform: 'scaleX(0)' }} suppressHydrationWarning />
            </div>
          </div>
          <script dangerouslySetInnerHTML={{ __html: COUNTER }} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
