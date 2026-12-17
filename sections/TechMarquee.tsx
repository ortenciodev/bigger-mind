const tech = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'AWS', 'Google Cloud', 'Tailwind CSS', 'REST & GraphQL']

export function TechMarquee() {
  return (
    <div className="relative border-y border-white/10 bg-white/[0.02] py-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <ul className="flex w-max animate-marquee">
        {[...tech, ...tech].map((t, i) => (
          <li key={i} aria-hidden={i >= tech.length} className="flex items-center gap-10 pr-10 font-display text-xl font-semibold text-white/40 whitespace-nowrap">
            {t}
            <span className="w-1.5 h-1.5 rotate-45 bg-primary/60" />
          </li>
        ))}
      </ul>
    </div>
  )
}
