'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useReducedMotion } from '@/lib/motion'

/**
 * The hero's operating arc as a deck of cards. The six steps are stacked;
 * the top card shows the current step (glyph, name, a line on what it
 * means), the next two peek out above it. Every three seconds the front
 * card turns away like a page (hinged on its right edge) and the deck
 * settles forward, so the sequence deals itself out continuously. Pauses while the pointer is over it; the dots beneath jump
 * to a step. Under reduced motion it stands still on the current step.
 */

type Step = { name: string; note: string; icon: ReactNode }

const steps: Step[] = [
  {
    name: 'Idea',
    note: 'A sharp thesis on where the internet is heading, held by someone who wants to build it.',
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M6 6l1.4 1.4M16.6 16.6L18 18M18 6l-1.4 1.4M7.4 16.6L6 18" />
      </>
    ),
  },
  {
    name: 'Operator',
    note: 'A founder who thinks in decades, backed with capital, infrastructure, and patience.',
    icon: (
      <>
        <circle cx="12" cy="8.5" r="3.5" />
        <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" />
      </>
    ),
  },
  {
    name: 'Build',
    note: 'First customers, first revenue, real demand. The company earns before it grows.',
    icon: <path d="M4 20V10M10 20V4M16 20v-8M22 20V7" />,
  },
  {
    name: 'Scale',
    note: 'Shared capital, talent, and distribution accelerate what already works.',
    icon: (
      <>
        <path d="M12 3l8 4.5-8 4.5-8-4.5L12 3z" />
        <path d="M4 12l8 4.5 8-4.5M4 16.5L12 21l8-4.5" />
      </>
    ),
  },
  {
    name: 'Compound',
    note: 'Retention and cash flow stack year after year, long after the noise has moved on.',
    icon: <path d="M4 17c3-1 5-5 8-7s5-2 8-6M14 4h6v6" />,
  },
  {
    name: 'Forever',
    note: 'A durable company with its own identity, team, and roadmap. Held, not flipped.',
    icon: <path d="M6 21V4M6 4h11l-2.5 3.5L17 11H6" />,
  },
]

const INTERVAL = 3000
const VISIBLE = 3
const EASE = [0.16, 1, 0.3, 1] as const

export default function HeroArc() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = steps.length

  useEffect(() => {
    if (reduce || paused) return
    const t = setInterval(() => setIndex((i) => (i + 1) % n), INTERVAL)
    return () => clearInterval(t)
  }, [reduce, paused, index, n])

  return (
    <div
      className="flex flex-col gap-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* The deck: the top three cards, the next ones peeking above the
          front card like a fanned deck. Each card is positioned by how far
          it is from the front. */}
      <div className="relative h-[22rem] [perspective:75rem] sm:h-[22.5rem]" aria-live="polite">
        <AnimatePresence initial={false}>
          {steps.map((step, i) => {
            const pos = (i - index + n) % n
            if (pos >= VISIBLE) return null
            const top = pos === 0
            return (
              <motion.div
                key={step.name}
                initial={reduce ? false : { opacity: 0, y: -90, scale: 0.84 }}
                animate={{
                  opacity: 1 - pos * 0.22,
                  y: -pos * 36,
                  scale: 1 - pos * 0.05,
                  zIndex: VISIBLE - pos,
                }}
                exit={
                  reduce
                    ? undefined
                    : { opacity: [1, 1, 0], transition: { duration: 0.8, times: [0, 0.7, 1], ease: 'easeInOut' } }
                }
                transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 bottom-0 origin-bottom [transform-style:preserve-3d]"
                style={{ zIndex: VISIBLE - pos }}
              >
                {/* The front card leaves like a page turning: it hinges on
                    its right edge and swings away to the right while the
                    next one settles into place beneath. */}
                <motion.div
                  exit={
                    reduce
                      ? undefined
                      : { rotateY: 100, x: 28, y: -6, transition: { duration: 0.8, ease: [0.2, 0.75, 0.25, 1] } }
                  }
                  style={{ transformOrigin: 'right center', backfaceVisibility: 'hidden' }}
                  className="relative h-[17rem] overflow-hidden rounded-2xl border border-line bg-white p-7 shadow-[0_28px_70px_-32px_rgba(17,17,17,0.35)] sm:p-8"
                >
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-accent" />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(79,70,255,0.2),rgba(79,70,255,0.05)_55%,transparent)]"
                  />
                  {/* big faint glyph as a watermark */}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#4F46FF"
                    strokeWidth={0.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="pointer-events-none absolute -bottom-10 -right-6 h-56 w-56 opacity-[0.07]"
                    aria-hidden="true"
                  >
                    {step.icon}
                  </svg>

                  <div className="relative flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white shadow-[0_12px_30px_-10px_rgba(79,70,255,0.7)]">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                        {step.icon}
                      </svg>
                    </span>
                    {top && (
                      <span className="font-mono text-[0.5625rem] uppercase tracking-meta text-muted">
                        {i === n - 1 ? 'The destination' : `Next: ${steps[i + 1].name}`}
                      </span>
                    )}
                  </div>
                  <h2 className="relative mt-6 font-serif text-[2.5rem] font-light leading-none tracking-tightest text-ink sm:text-[2.75rem]">
                    {step.name}
                  </h2>
                  <p className="relative mt-4 max-w-[34ch] text-[0.9375rem] leading-[1.65] text-muted [text-wrap:pretty]">
                    {step.note}
                  </p>
                </motion.div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {/* dots: one per step, the current one long and indigo */}
      <div role="tablist" aria-label="The operating arc" className="flex items-center justify-center gap-2">
        {steps.map((s, i) => {
          const on = i === index
          return (
            <button
              key={s.name}
              type="button"
              role="tab"
              aria-selected={on}
              aria-label={s.name}
              onClick={() => setIndex(i)}
              className="group flex h-6 items-center outline-none"
            >
              <span
                className={`block h-1.5 rounded-full transition-[width,background-color] duration-[400ms] ease-editorial group-focus-visible:ring-2 group-focus-visible:ring-accent/50 ${
                  on ? 'w-7 bg-accent' : 'w-1.5 bg-ink/20 group-hover:bg-ink/50'
                }`}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}
