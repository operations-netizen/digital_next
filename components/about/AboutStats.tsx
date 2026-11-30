import type { ReactNode } from 'react'
import Reveal from '@/components/ui/Reveal'
import CountUp from '@/components/ui/CountUp'
import { impactStats } from '@/lib/site'

/**
 * By the numbers - the group's real figures, animated on scroll, as a row
 * of cards (3-up on tablets, 2-up on phones). Each card: a glyph in a ring,
 * the figure large in the serif, and its label. Hover is the site's
 * language: the card lifts, an accent rule draws across its top, the ring
 * fills indigo.
 */

const icons: Record<string, ReactNode> = {
  Brands: (
    <>
      <path d="M12 3l8 4.5-8 4.5-8-4.5L12 3z" />
      <path d="M4 12l8 4.5 8-4.5M4 16.5L12 21l8-4.5" />
    </>
  ),
  People: (
    <>
      <circle cx="9" cy="9" r="3" />
      <circle cx="16" cy="10" r="2.5" />
      <path d="M3 20c0-3 2.7-5 6-5s6 2 6 5M14 19c.5-2 2-3.5 4.5-3.5S22 17 22 19" />
    </>
  ),
  Countries: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.1 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.1-3.6-8.5s1.2-6.2 3.6-8.5z" />
    </>
  ),
  Offices: <path d="M4 21V8l8-5 8 5v13M9 21v-6h6v6M4 21h16" />,
  'Global partners': (
    <>
      <circle cx="8" cy="12" r="4.5" />
      <circle cx="16" cy="12" r="4.5" />
    </>
  ),
  'Years building': <path d="M4 17c3-1 5-5 8-7s5-2 8-6M14 4h6v6" />,
}

export default function AboutStats() {
  return (
    <section className="py-12 sm:py-14 lg:py-16">
      <div className="shell">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="display max-w-[18ch] text-statement">
                A group with <em className="italic text-accent">real scale</em>.
              </h2>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9 lg:pb-2" delay={0.12}>
            <p className="max-w-[38ch] text-base leading-[1.7] text-muted">
              Independent brands, one shared platform. These are the group
              figures behind that model.
            </p>
          </Reveal>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {impactStats.map((s, i) => (
            <Reveal key={s.label} delay={(i % 6) * 0.06} className="h-full">
              <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-[linear-gradient(180deg,#FFFFFF,#F7F7FA)] p-5 shadow-[0_2px_8px_-4px_rgba(17,17,17,0.06)] transition-[transform,box-shadow,border-color] duration-[400ms] ease-editorial hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_24px_50px_-24px_rgba(79,70,255,0.35)] sm:p-6">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-[500ms] ease-editorial group-hover:scale-x-100"
                />
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-accent transition-[background-color,border-color,color] duration-[400ms] ease-editorial group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-[1.125rem] w-[1.125rem]" aria-hidden="true">
                    {icons[s.label]}
                  </svg>
                </span>
                <dd className="mt-6 font-serif text-[clamp(2.25rem,3.2vw,3rem)] font-light leading-none tracking-tightest text-ink tabular-nums">
                  <CountUp value={s.value} suffix={s.suffix} />
                </dd>
                <dt className="order-last mt-3 font-mono text-[0.625rem] uppercase tracking-meta text-muted">{s.label}</dt>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
