import Reveal from '@/components/ui/Reveal'
import { techStack } from '@/lib/about'

/**
 * Technology - the tools and platforms used across the group, as equal
 * cards with a role glyph (no logo soup). Renders nothing if the list
 * is empty.
 */
export default function TechStack() {
  if (techStack.length === 0) return null

  // A line glyph per platform, chosen by what it's used for
  const glyph = (role: string) => {
    const r = role.toLowerCase()
    if (r.includes('security')) return <path d="M12 3l7 3v5.5c0 4.5-3 8.2-7 9.5-4-1.3-7-5-7-9.5V6l7-3z" />
    if (r.includes('ai')) return <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" />
    if (r.includes('code')) return <path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.5 5l-3 14" />
    if (r.includes('workplace')) return (
      <>
        <rect x="3.5" y="7" width="17" height="12.5" rx="2" />
        <path d="M9 7V5.5A1.5 1.5 0 0110.5 4h3A1.5 1.5 0 0115 5.5V7M3.5 12.5h17" />
      </>
    )
    if (r.includes('crm') || r.includes('marketing')) return (
      <>
        <circle cx="12" cy="12" r="2.5" />
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8" />
      </>
    )
    if (r.includes('database') || r.includes('data')) return (
      <>
        <ellipse cx="12" cy="6" rx="7" ry="2.75" />
        <path d="M5 6v12c0 1.5 3.1 2.75 7 2.75s7-1.25 7-2.75V6M5 12c0 1.5 3.1 2.75 7 2.75s7-1.25 7-2.75" />
      </>
    )
    // cloud
    return <path d="M7 18.5h10.5a4 4 0 00.6-7.95A6 6 0 006.6 9.2 4.7 4.7 0 007 18.5z" />
  }

  return (
    <section className="py-14 sm:py-16 lg:py-20">
      <div className="shell">
        <Reveal>
          <h2 className="display max-w-[18ch] text-statement">
            The tools we <em className="italic text-accent">build with</em>.
          </h2>
        </Reveal>

        {/* Eight equal cards (the card language used across /about): a
            glyph for its role, the platform's name, and what it's used for.
            Hover: the card lifts, an accent rule draws across its top, the
            glyph tile fills indigo, the name nudges right. */}
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4">
          {techStack.map((t, i) => (
            <Reveal key={t.name} as="li" delay={(i % 4) * 0.05} className="h-full">
              <div className="group relative flex h-full items-center gap-4 overflow-hidden rounded-2xl border border-line bg-[linear-gradient(180deg,#FFFFFF,#F7F7FA)] p-5 shadow-[0_2px_8px_-4px_rgba(17,17,17,0.06)] transition-[transform,box-shadow,border-color] duration-[400ms] ease-editorial hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_24px_50px_-24px_rgba(79,70,255,0.35)] sm:p-6">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-[500ms] ease-editorial group-hover:scale-x-100"
                />
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-white text-accent transition-[background-color,border-color,color] duration-[400ms] ease-editorial group-hover:border-accent group-hover:bg-accent group-hover:text-white"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                    {glyph(t.role)}
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block font-serif text-[1.25rem] leading-tight tracking-tight text-ink transition-transform duration-[400ms] ease-editorial group-hover:translate-x-1 sm:text-[1.375rem]">
                    {t.name}
                  </span>
                  <span className="mt-1 block font-mono text-[0.5625rem] uppercase tracking-meta text-muted">{t.role}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
