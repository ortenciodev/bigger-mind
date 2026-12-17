// Linhas de relevo geradas em código, como um mapa topográfico.
function ring(cx: number, cy: number, r: number, phase: number) {
  const points = Array.from({ length: 73 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2
    const k = r * (1 + 0.16 * Math.sin(3 * a + phase) + 0.09 * Math.sin(5 * a - phase * 1.7))
    return `${(cx + Math.cos(a) * k).toFixed(1)} ${(cy + Math.sin(a) * k).toFixed(1)}`
  })
  return `M${points.join('L')}Z`
}

const rings = [
  ...Array.from({ length: 9 }, (_, i) => ring(230, 210, 40 + i * 34, 0.4 + i * 0.22)),
  ...Array.from({ length: 9 }, (_, i) => ring(1000, 520, 40 + i * 36, 2.6 + i * 0.2)),
]

export function Contours({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      {rings.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={i % 6 === 2 ? '#00D4FF' : '#6d7cff'} strokeOpacity={i % 6 === 2 ? 0.45 : 0.14} strokeWidth="1.2" />
      ))}
    </svg>
  )
}
