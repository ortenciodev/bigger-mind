'use client'

import { useEffect, useRef } from 'react'

// Globo de pontos conectados, desenhado em canvas. Gira sozinho e acompanha o mouse.
export function ParticleGlobe({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const count = window.innerWidth < 768 ? 240 : 520
    const points = Array.from({ length: count }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / count
      const r = Math.sqrt(1 - y * y)
      const a = i * Math.PI * (3 - Math.sqrt(5))
      return [Math.cos(a) * r, y, Math.sin(a) * r] as const
    })
    // Pares vizinhos são calculados uma vez só.
    const links: [number, number][] = []
    const max = count < 300 ? 0.27 : 0.19
    for (let i = 0; i < count; i++)
      for (let j = i + 1; j < count; j++)
        if (Math.hypot(points[i][0] - points[j][0], points[i][1] - points[j][1], points[i][2] - points[j][2]) < max) links.push([i, j])

    let w = 0, h = 0, frame = 0, angle = 0, tx = 0, ty = 0, mx = 0, my = 0, visible = true
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const draw = () => {
      mx += (tx - mx) * 0.04
      my += (ty - my) * 0.04
      angle += 0.0018
      const ry = angle + mx * 0.6
      const rx = -0.35 + my * 0.4
      const radius = Math.min(w * 0.55, h * 0.62)
      const p = points.map(([x, y, z]) => {
        const x1 = x * Math.cos(ry) - z * Math.sin(ry)
        const z1 = x * Math.sin(ry) + z * Math.cos(ry)
        const y1 = y * Math.cos(rx) - z1 * Math.sin(rx)
        const z2 = y * Math.sin(rx) + z1 * Math.cos(rx)
        const s = 2.6 / (2.6 - z2)
        return [w / 2 + x1 * radius * s, h / 2 + y1 * radius * s, (z2 + 1) / 2] as const
      })
      ctx.clearRect(0, 0, w, h)
      ctx.lineWidth = 0.6
      for (const [i, j] of links) {
        const depth = (p[i][2] + p[j][2]) / 2
        ctx.strokeStyle = `rgba(90,140,255,${0.04 + depth * 0.22})`
        ctx.beginPath()
        ctx.moveTo(p[i][0], p[i][1])
        ctx.lineTo(p[j][0], p[j][1])
        ctx.stroke()
      }
      p.forEach(([x, y, depth], i) => {
        ctx.fillStyle = i % 9 === 0 ? `rgba(168,110,255,${depth})` : `rgba(0,212,255,${0.15 + depth * 0.7})`
        ctx.beginPath()
        ctx.arc(x, y, 0.6 + depth * 1.5, 0, Math.PI * 2)
        ctx.fill()
      })
    }
    const loop = () => {
      if (visible) draw()
      frame = requestAnimationFrame(loop)
    }
    const move = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5
      ty = e.clientY / window.innerHeight - 0.5
    }
    const onResize = () => { resize(); draw() }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })

    resize()
    draw()
    observer.observe(canvas)
    window.addEventListener('resize', onResize)
    if (!still) {
      window.addEventListener('pointermove', move)
      loop()
    }
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={className} />
}
