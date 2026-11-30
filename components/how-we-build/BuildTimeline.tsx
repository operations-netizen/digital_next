'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useInView } from 'framer-motion'
import { useReducedMotion } from '@/lib/motion'

/**
 * How Every Company Is Built - the seven stages as a row of cards you can
 * step through. It advances one card every few seconds on its own and
 * loops forward (the first stage comes back in from the right); previous /
 * next arrows and the dots give the reader control, and it pauses while
 * the pointer is over it. Auto-advance only runs while the row is on
 * screen, so a reader arriving at it starts from stage 01. A thin
 * spine runs beneath the cards with a node under each. Under reduced
 * motion it never auto-advances and steps without animation.
 */

type Stage = {
  no: string
  title: string
  body: string
  icon: ReactNode
}

const stages: Stage[] = [
  {
    no: '01',
    title: 'Idea',
    body: 'A sharp thesis about where the internet is heading, held by an operator who wants to build it.',
    icon: (
      <>
        <circle cx="12" cy="12" r="4.5" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M6 6l1.4 1.4M16.6 16.6L18 18M18 6l-1.4 1.4M7.4 16.6L6 18" />
      </>
    ),
  },
  {
    no: '02',
    title: 'Validation',
    body: 'The first customers prove the thesis. Demand is real, narrow, and worth serving well.',
    icon: (
      <>
        <path d="M4 12.5l5 5L20 6.5" />
      </>
    ),
  },
  {
    no: '03',
    title: 'First Revenue',
    body: 'The company earns before it raises. Cash flow, not narrative, funds the next step.',
    icon: (
      <>
        <path d="M12 21V3" />
        <path d="M6 9l6-6 6 6" />
      </>
    ),
  },
  {
    no: '04',
    title: 'Product-Market Fit',
    body: 'Retention compounds. The product pulls the market rather than the market being pushed.',
    icon: (
      <>
        <circle cx="9" cy="12" r="6" />
        <circle cx="15" cy="12" r="6" />
      </>
    ),
  },
  {
    no: '05',
    title: 'Scale',
    body: 'Shared capital, talent, and distribution accelerate what already works.',
    icon: (
      <>
        <path d="M4 20V10M10 20V4M16 20v-8M22 20V7" />
      </>
    ),
  },
  {
    no: '06',
    title: 'Platform',
    body: 'The company graduates onto the group platform - infrastructure it would take years to build alone.',
    icon: (
      <>
        <path d="M12 3l8 4.5-8 4.5-8-4.5L12 3z" />
        <path d="M4 12l8 4.5 8-4.5M4 16.5L12 21l8-4.5" />
      </>
    ),
  },
  {
    no: '07',
    title: 'Independent Company',
    body: 'A durable business with its own identity, team, and roadmap - built to compound for decades.',
    icon: (
      <>
        <path d="M6 21V4M6 4h11l-2.5 3.5L17 11H6" />
      </>
    ),
  },
]

function Glyph({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      {children}
    </svg>
  )
}

const INTERVAL = 3000
const EASE = [0.22, 1, 0.36, 1] as const

export default function BuildTimeline() {
  const reduce = useReducedMotion()
  // Each cycle is the seven stages plus a dark closing card, so the loop
  // reads as a sequence that ends and begins again rather than running on.
  // The cycle is laid twice so the row can always move forward: once the
  // first copy has scrolled out, the position snaps back by one copy (which
  // looks identical) and the loop continues from the right.
  const cycle: (Stage | null)[] = [...stages, null]
  const n = cycle.length
  const track = [...cycle, ...cycle]
  const rootRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  // Start the loop only once the row is meaningfully on screen.
  const inView = useInView(rootRef, { amount: 0.4 })
  const cardRef = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  const [instant, setInstant] = useState(false)
  const [paused, setPaused] = useState(false)
  const [step, setStep] = useState(0) // one card's width + gap, in px

  useEffect(() => {
    const measure = () => {
      const card = cardRef.current
      if (!card) return
      const li = card.parentElement!
      const gapRaw = parseFloat(getComputedStyle(li.parentElement!).columnGap)
      const gap = Number.isFinite(gapRaw) ? gapRaw : 0
      const w = card.getBoundingClientRect().width + gap
      if (Number.isFinite(w) && w > 0) setStep(w)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const next = () => {
    setInstant(false)
    setIndex((i) => i + 1)
  }
  const prev = () => {
    if (index <= 0) {
      // jump to the identical position one copy along, then slide back one
      setInstant(true)
      setIndex(n)
      requestAnimationFrame(() => {
        setInstant(false)
        setIndex(n - 1)
      })
    } else {
      setInstant(false)
      setIndex((i) => i - 1)
    }
  }
  const goTo = (i: number) => {
    setInstant(false)
    setIndex(i)
  }
  // After sliding into the second copy, snap back silently to the first
  const onSettled = () => {
    if (index >= n) {
      setInstant(true)
      setIndex(index - n)
      requestAnimationFrame(() => setInstant(false))
    }
  }
  const current = ((index % n) + n) % n

  useEffect(() => {
    if (reduce || paused || !inView) return
    const t = setInterval(next, INTERVAL)
    return () => clearInterval(t)
  }, [reduce, paused, inView, index])

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Controls: previous / next, and a dot per stage */}
      <div className="mb-6 flex items-center justify-between">
        <div role="tablist" aria-label="Stages" className="flex items-center gap-2">
          {stages.map((st, i) => {
            const on = i === current
            return (
              <button
                key={st.no}
                type="button"
                role="tab"
                aria-selected={on}
                aria-label={st.title}
                onClick={() => goTo(i)}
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
        <div className="flex items-center gap-2">
          {[
            { label: 'Previous stage', onClick: prev, glyph: 'M15 5l-7 7 7 7' },
            { label: 'Next stage', onClick: next, glyph: 'M9 5l7 7-7 7' },
          ].map((b) => (
            <button
              key={b.label}
              type="button"
              aria-label={b.label}
              onClick={b.onClick}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink outline-none transition-[background-color,border-color,color] duration-300 ease-editorial hover:border-ink hover:bg-ink hover:text-white focus-visible:ring-2 focus-visible:ring-accent/50"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                <path d={b.glyph} />
              </svg>
            </button>
          ))}
        </div>
      </div>

      <div ref={viewportRef} className="overflow-hidden pb-6 pt-2">
        <motion.ol
          className="flex gap-5 sm:gap-6"
          animate={{ x: -index * step }}
          transition={reduce || instant ? { duration: 0 } : { duration: 0.7, ease: EASE }}
          onAnimationComplete={onSettled}
        >
          {track.map((st, i) =>
            st === null ? (
              <li key={`cap-${i}`} aria-hidden={i >= n ? 'true' : undefined} className="relative shrink-0">
                {/* closing card: the cycle's end, on the dark + indigo ground */}
                <article className="relative flex h-full w-[18rem] flex-col justify-between overflow-hidden rounded-2xl bg-[linear-gradient(160deg,#1B1D33_0%,#0F1118_70%)] p-7 text-white shadow-[0_24px_60px_-30px_rgba(15,17,24,0.6)] sm:w-[21rem] sm:p-8">
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-accent" />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-14 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(closest-side,rgba(79,70,255,0.5),rgba(79,70,255,0.12)_55%,transparent)]"
                  />
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#A5A1FF]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                      <path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5" />
                    </svg>
                  </span>
                  <div className="relative">
                    <h3 className="font-serif text-[1.625rem] font-light leading-tight tracking-tight sm:text-[1.75rem]">
                      Then it begins <em className="italic text-[#C9C6FF]">again</em>.
                    </h3>
                    <p className="mt-3 text-[0.9375rem] leading-[1.65] text-white/60">
                      Every brand in the group travels the same path.
                    </p>
                  </div>
                </article>
              </li>
            ) : (
            <li key={`${st.no}-${i}`} aria-hidden={i >= n ? 'true' : undefined} className="relative shrink-0">
              <article
                ref={i === 0 ? cardRef : undefined}
                className="relative flex h-full w-[18rem] flex-col overflow-hidden rounded-2xl border border-line bg-white p-7 shadow-[0_24px_60px_-34px_rgba(17,17,17,0.3)] transition-[transform,box-shadow] duration-[500ms] ease-editorial hover:-translate-y-1 hover:shadow-[0_30px_70px_-30px_rgba(17,17,17,0.4)] sm:w-[21rem] sm:p-8"
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-accent" />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(closest-side,rgba(79,70,255,0.18),rgba(79,70,255,0.05)_55%,transparent)]"
                />
                <div className="relative flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white shadow-[0_12px_30px_-10px_rgba(79,70,255,0.7)]">
                    <Glyph>{st.icon}</Glyph>
                  </span>
                  <span className="font-mono text-[0.625rem] uppercase tracking-meta text-accent">
                    Step {st.no}
                  </span>
                </div>
                <h3 className="relative mt-7 font-serif text-[1.625rem] font-normal leading-tight tracking-tight text-ink sm:text-[1.75rem]">
                  {st.title}
                </h3>
                <p className="relative mt-3 text-[0.9375rem] leading-[1.65] text-muted">{st.body}</p>
              </article>
              {/* node on the spine */}
              <span aria-hidden="true" className="absolute -bottom-6 left-8 h-2 w-2 translate-y-1/2 rounded-full bg-accent" />
            </li>
            ),
          )}
        </motion.ol>
      </div>
      {/* spine under the cards */}
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-accent/40" />
    </div>
  )
}
