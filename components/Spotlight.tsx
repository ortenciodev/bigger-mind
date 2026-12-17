'use client'

// Brilho que segue o cursor dentro de um cartão.
export function Spotlight({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <article
      className={`card spotlight ${className}`}
      onPointerMove={e => {
        const box = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`)
        e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`)
      }}
    >
      {children}
    </article>
  )
}
