'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { withBase } from '@/lib/asset'
import { companies } from '@/lib/companies'
import { useReducedMotion } from '@/lib/motion'

/**
 * Featured-brand switcher - the /brands hero centrepiece. One large card
 * shows a brand (index, mark in its own colours, category, a line about
 * it, and a route to its showcase); a row of logo tabs beneath switches
 * between them. It advances on its own every two seconds, pausing while
 * the pointer (or keyboard focus) is on it; under reduced motion it never
 * auto-advances and the card swaps without animation. Each brand's own colour marks the card's
 * top edge, its corner glow and the active tab.
 */

export default function BrandNameWall() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const c = companies[index]

  useEffect(() => {
    if (reduce || paused) return
    const t = setInterval(() => setIndex((i) => (i + 1) % companies.length), 2000)
    return () => clearInterval(t)
  }, [reduce, paused, index])

  return (
    <div
      className="flex flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Featured card */}
      <div
        className="relative overflow-hidden rounded-2xl border border-line bg-white shadow-[0_28px_70px_-32px_rgba(17,17,17,0.35)]"
        style={{ '--brand': c.primaryColor } as React.CSSProperties}
        aria-live="polite"
      >
        {/* The new brand's content fades up over the card in place - no
            exit phase, so the card never sits empty between brands. */}
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={c.id}
            initial={reduce ? false : { opacity: 0.35, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative p-6 sm:p-8"
          >
            {/* brand colour: a rule along the top, a pool in the corner */}
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-[var(--brand)]" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full"
              style={{
                background: `radial-gradient(closest-side, ${c.primaryColor}40, ${c.primaryColor}0D 55%, transparent)`,
              }}
            />

            <div className="relative flex items-start justify-end">
              <span className="font-mono text-[0.625rem] uppercase tracking-meta text-muted">
                {c.founded ? `Est. ${c.founded}` : c.status}
              </span>
            </div>

            <div className="relative flex h-20 items-center sm:h-24">
              {c.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={withBase(c.logo)}
                  alt={`${c.name} logo`}
                  width={c.logoWidth}
                  height={c.logoHeight}
                  className={`w-auto object-contain ${
                    c.id === 'digital-web-solutions' ? 'max-h-16 max-w-[9rem]' : 'max-h-9 max-w-[13rem]'
                  }`}
                />
              ) : (
                <span className="font-serif text-3xl leading-none tracking-tight text-ink">{c.name}</span>
              )}
            </div>

            {/* Every mark is a wordmark, so it is the heading; the name is
                kept for screen readers rather than printed twice. */}
            <h2 className="sr-only">{c.name}</h2>
            <p className="relative font-mono text-[0.625rem] uppercase tracking-meta text-muted">
              {c.category}
            </p>
            <p className="relative mt-4 max-w-[36ch] text-[0.9375rem] leading-relaxed text-muted [text-wrap:pretty]">
              {c.description}
            </p>

            <a
              href={`#${c.id}`}
              aria-label={`View ${c.name}`}
              className="group relative mt-6 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-ink outline-none transition-colors duration-[250ms] ease-editorial hover:text-[var(--brand)] focus-visible:underline"
            >
              View brand
              <span className="text-[var(--brand)] transition-transform duration-[250ms] ease-editorial group-hover:translate-y-0.5">
                &darr;
              </span>
            </a>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Logo tabs */}
      <div role="tablist" aria-label="Brands" className="grid grid-cols-5 gap-2 sm:gap-3">
        {companies.map((b, i) => {
          const on = i === index
          return (
            <button
              key={b.id}
              type="button"
              role="tab"
              aria-selected={on}
              aria-label={b.name}
              onClick={() => setIndex(i)}
              style={{ '--brand': b.primaryColor } as React.CSSProperties}
              className={[
                'relative flex h-14 items-center justify-center overflow-hidden rounded-xl border bg-white px-2 outline-none transition-[border-color,box-shadow,opacity,transform] duration-[400ms] ease-editorial focus-visible:ring-2 focus-visible:ring-accent/50 sm:h-16',
                on
                  ? 'border-[var(--brand)] shadow-[0_14px_30px_-16px_rgba(17,17,17,0.35)]'
                  : 'border-line opacity-60 hover:-translate-y-0.5 hover:opacity-100',
              ].join(' ')}
            >
              {b.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={withBase(b.logo)}
                  alt=""
                  width={b.logoWidth}
                  height={b.logoHeight}
                  className={`w-auto object-contain ${
                    b.id === 'digital-web-solutions' ? 'max-h-8 max-w-[3.5rem] sm:max-h-9' : 'max-h-4 max-w-[4rem] sm:max-w-[4.5rem]'
                  }`}
                />
              ) : (
                <span className="font-mono text-[0.625rem] tracking-widest text-ink">{b.ticker}</span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
