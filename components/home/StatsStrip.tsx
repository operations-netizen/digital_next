import Reveal from '@/components/ui/Reveal'
import CountUp from '@/components/ui/CountUp'
import { quickStats } from '@/lib/site'

/**
 * Group figures, directly beneath the hero, on a full-bleed dark band (the
 * band is background only; the figures stay in the shell). The band's edges
 * are the seams, so there are no rules above or below it. The accent "+" is
 * lifted to a light indigo, since the brand accent is too dark to read on
 * black.
 */
export default function StatsStrip() {
  return (
    <section className="bg-dark">
      <div className="shell grid grid-cols-2 gap-y-10 py-12 sm:grid-cols-4 sm:gap-y-0 sm:py-14">
        {quickStats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.08}
            className={[
              'px-1 sm:px-8 sm:first:pl-0',
              i > 0 ? 'sm:border-l sm:border-white/10' : '',
            ].join(' ')}
          >
            <div className="font-serif text-[3rem] font-light leading-none tracking-tighter text-white sm:text-[3.75rem] [&_.text-accent]:text-[#A5A1FF]">
              <CountUp value={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-4 font-mono text-[0.6875rem] uppercase tracking-meta text-white/55">
              {s.label}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
