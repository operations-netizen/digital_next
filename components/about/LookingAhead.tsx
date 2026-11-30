import type { ReactNode } from 'react'
import Reveal from '@/components/ui/Reveal'
import TextReveal from '@/components/ui/TextReveal'
import { lookingAhead } from '@/lib/about'

/**
 * Looking ahead - closes on vision rather than history.
 *
 * Three commitment cards hang from a horizon line that runs left to right,
 * fading from hairline grey into accent and ending in an arrow - the
 * direction of travel. A node on the line sits above each card. Each card:
 * a glyph in a ring, the commitment, and a line on it. Hover: the card
 * lifts, an accent rule draws across its top, the ring and its node fill.
 */

const glyphs: ReactNode[] = [
  // more brands, held longer - rising line
  <path key="a" d="M4 17c3-1 5-5 8-7s5-2 8-6M14 4h6v6" />,
  // a deeper shared platform - layers
  <g key="b">
    <path d="M12 3l8 4.5-8 4.5-8-4.5L12 3z" />
    <path d="M4 12l8 4.5 8-4.5M4 16.5L12 21l8-4.5" />
  </g>,
  // patient by design - hourglass
  <path key="c" d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9" />,
]

export default function LookingAhead() {
  return (
    <section className="py-14 sm:py-16 lg:py-20">
      <div className="shell">
        <TextReveal
          as="h2"
          className="display text-statement"
          lines={[
            <>
              The next <em className="italic text-accent">decade</em>.
            </>,
          ]}
        />

        <div className="relative mt-12 sm:mt-14">
          {/* Horizon - from sm up, running behind the nodes */}
          <span
            aria-hidden="true"
            className="absolute left-0 right-6 top-[0.3125rem] hidden h-px bg-gradient-to-r from-line via-accent/40 to-accent sm:block"
          />
          <span aria-hidden="true" className="absolute right-0 top-[-0.0625rem] hidden font-mono text-sm leading-none text-accent sm:block">
            &rarr;
          </span>

          <ol className="grid gap-4 sm:grid-cols-3 sm:gap-5">
            {lookingAhead.map((item, i) => (
              <Reveal key={item.lead} as="li" delay={i * 0.1} className="group relative h-full sm:pt-8">
                {/* node on the horizon, centred over the card's left padding */}
                <span
                  aria-hidden="true"
                  className="absolute left-7 top-0 hidden h-[0.6875rem] w-[0.6875rem] rounded-full border-2 border-accent bg-white transition-colors duration-500 ease-editorial group-hover:bg-accent sm:block"
                />
                <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-[linear-gradient(180deg,#FFFFFF,#F7F7FA)] p-6 shadow-[0_2px_8px_-4px_rgba(17,17,17,0.06)] transition-[transform,box-shadow,border-color] duration-[400ms] ease-editorial group-hover:-translate-y-1 group-hover:border-accent/30 group-hover:shadow-[0_24px_50px_-24px_rgba(79,70,255,0.35)] sm:p-7">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-[500ms] ease-editorial group-hover:scale-x-100"
                  />
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-accent transition-[background-color,border-color,color] duration-[400ms] ease-editorial group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                      {glyphs[i % glyphs.length]}
                    </svg>
                  </span>
                  <h3 className="mt-6 font-serif text-[1.5rem] font-normal leading-[1.15] tracking-tight text-ink transition-transform duration-[400ms] ease-editorial group-hover:translate-x-1 sm:text-[1.625rem]">
                    {item.lead}
                  </h3>
                  <p className="mt-3 max-w-[38ch] text-[0.9375rem] leading-[1.65] text-muted">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
