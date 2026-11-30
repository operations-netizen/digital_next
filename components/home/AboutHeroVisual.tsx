'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { withBase } from '@/lib/asset'
import { companies } from '@/lib/companies'
import { useReducedMotion } from '@/lib/motion'

/**
 * About-page hero companion - the group as a fan. Digital Next is the apex
 * (its mark in white on an indigo disc, ringed); two brands sit on the
 * outer middle tier and the rest along the base inside them, each a white
 * logo card with its category beneath, every one connected straight to
 * the hub. Lines draw in on load and small dots travel them;
 * hovering a card lifts it, lights its connector and shows a rule in the
 * brand's own colour. Each card opens the brand's site. Static under
 * reduced motion.
 */

const W = 520
const H = 458
const HUB = { x: 260, y: 78 }
const CARD_W = 136 // px, matches w-[8.5rem]
const EASE = [0.16, 1, 0.3, 1] as const

// A fan beneath the hub: two brands on the outer middle tier and the rest
// along the base, inside them - so every connector runs straight from
// Digital Next to its brand without crossing another card.
function layout(n: number) {
  const mid = Math.min(2, n)
  const rows = [Array.from({ length: mid }, (_, i) => i), Array.from({ length: n - mid }, (_, i) => mid + i)]
  const out: { x: number; y: number }[] = []
  // outer tier: pushed to the edges; base: spread inside them
  rows[0].forEach((idx, j) => {
    out[idx] = { x: rows[0].length === 1 ? W / 2 : j === 0 ? CARD_W / 2 + 4 : W - CARD_W / 2 - 4, y: 214 }
  })
  const base = rows[1]
  const step = CARD_W + 14
  const span = (base.length - 1) * step
  base.forEach((idx, j) => {
    out[idx] = { x: base.length === 1 ? W / 2 : W / 2 - span / 2 + step * j, y: 344 }
  })
  // every connector starts at the hub
  const links = out.map((t) => ({ from: { x: HUB.x, y: HUB.y + 64 }, to: { x: t.x, y: t.y - 8 } }))
  return { out, links }
}

export default function AboutHeroVisual() {
  const reduce = useReducedMotion()
  const [hover, setHover] = useState<string | null>(null)
  // The energy effects (streaks, landing glows, ripples) start only once
  // the lines and cards have finished drawing in, so the first load stays
  // clean; they're mounted then, rather than sitting on the page early.
  const [live, setLive] = useState(false)
  useEffect(() => {
    if (reduce) return
    const t = setTimeout(() => setLive(true), 1900)
    return () => clearTimeout(t)
  }, [reduce])
  const { out: pos, links } = layout(companies.length)

  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="aboutStreak" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8B85FF" />
            <stop offset="100%" stopColor="#4F46FF" />
          </linearGradient>
          <radialGradient id="aboutHub" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4F46FF" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#4F46FF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={HUB.x} cy={HUB.y} r="130" fill="url(#aboutHub)" />
        {/* node where the lines meet each card */}
        {companies.map((c, i) => {
          const lit = hover === c.id
          return (
            // appears with its card, after its line has drawn in
            <motion.circle
              key={c.id}
              cx={pos[i].x}
              cy={pos[i].y - 8}
              r={lit ? 4.5 : 3}
              fill={lit ? '#4F46FF' : '#FFFFFF'}
              stroke="#4F46FF"
              strokeWidth="1.25"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: reduce ? 0 : 1.1 + i * 0.12 }}
              style={{ transition: 'r 300ms, fill 300ms' }}
            />
          )
        })}
        {links.map((l, i) => {
          const d = `M${l.from.x},${l.from.y} C${l.from.x},${l.from.y + 70} ${l.to.x},${l.to.y - 70} ${l.to.x},${l.to.y}`
          return (
            <g key={i}>
              <path d={d} fill="none" stroke="#111" strokeOpacity="0.08" strokeWidth="1" />
              <motion.path
                d={d}
                fill="none"
                stroke="#4F46FF"
                strokeWidth="1.25"
                strokeLinecap="round"
                initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.25 + i * 0.12, ease: EASE }}
                style={{ opacity: 0.45 }}
              />
              {/* energy: a bright streak gliding smoothly and continuously
                  from the hub down each line (dash on a 0..1 path) */}
              {live && (
                <motion.path
                  d={d}
                  fill="none"
                  stroke="url(#aboutStreak)"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="0.22 0.78"
                  initial={{ strokeDashoffset: 0.22 }}
                  animate={{ strokeDashoffset: -0.78 }}
                  transition={{ duration: 2.2, delay: i * 0.35, repeat: Infinity, ease: 'linear' }}
                />
              )}
              {/* the card's node fills with colour as the streak arrives,
                  then fades - same clock as the streak, so it lights the
                  moment the energy lands (the streak's head reaches the
                  card at the end of each cycle) */}
              {live && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0, 1, 1, 0] }}
                  transition={{ duration: 2.2, delay: i * 0.35, repeat: Infinity, ease: 'linear', times: [0, 0.9, 0.97, 1, 1] }}
                >
                  <circle cx={l.to.x} cy={l.to.y} r="9" fill="#4F46FF" fillOpacity="0.2" />
                  <circle cx={l.to.x} cy={l.to.y} r="4" fill="#4F46FF" />
                </motion.g>
              )}
              {live && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.9, delay: i * 0.35 + 2.2, repeat: Infinity, repeatDelay: 1.3, ease: 'easeOut' }}
                >
                  <circle cx={l.to.x} cy={l.to.y} r="9" fill="#4F46FF" fillOpacity="0.2" />
                  <circle cx={l.to.x} cy={l.to.y} r="4" fill="#4F46FF" />
                </motion.g>
              )}
            </g>
          )
        })}
      </svg>

      {/* Hub - positioned by a plain wrapper; the animation lives inside so
          its transform never overrides the centring */}
      <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${(HUB.x / W) * 100}%`, top: `${(HUB.y / H) * 100}%` }}>
        <motion.span
          className="relative flex h-32 w-32 items-center justify-center rounded-full bg-[linear-gradient(180deg,#6A62FF,#4F46FF)] shadow-[0_28px_70px_-20px_rgba(79,70,255,0.75)]"
          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          {/* signal ripples: two soft rings expanding from the disc and
              fading, offset so one is always going out */}
          {live &&
            [0, 1.6].map((delay) => (
              <motion.span
                key={delay}
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-accent"
                initial={{ scale: 1, opacity: 0 }}
                animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
                transition={{ duration: 3.2, delay, repeat: Infinity, ease: 'easeOut' }}
              />
            ))}
          {/* top-edge highlight for a touch of bevel */}
          <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.22),transparent_45%)]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBase('/logo-dn.png')} alt="Digital Next" width={565} height={120} className="relative h-auto w-[5.75rem] [filter:brightness(0)_invert(1)]" />
        </motion.span>
      </div>

      {/* Brand cards, top-anchored at each point */}
      {companies.map((c, i) => {
        const t = pos[i]
        return (
          <div key={c.id} className="absolute -translate-x-1/2" style={{ left: `${(t.x / W) * 100}%`, top: `${(t.y / H) * 100}%` }}>
            <motion.a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${c.name} - ${c.category} (opens in a new tab)`}
              className="group flex w-[8.5rem] flex-col items-center outline-none"
              onMouseEnter={() => setHover(c.id)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(c.id)}
              onBlur={() => setHover(null)}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.12, ease: EASE }}
            >
              <span
                className="relative flex h-14 w-full items-center justify-center overflow-hidden rounded-xl border border-ink/[0.08] bg-[linear-gradient(180deg,#FFFFFF,#F3F3F8)] px-3 shadow-[0_16px_36px_-18px_rgba(17,17,17,0.35)] transition-[transform,border-color,box-shadow] duration-[400ms] ease-editorial group-hover:-translate-y-0.5 group-hover:border-accent/60 group-hover:shadow-[0_20px_44px_-16px_rgba(79,70,255,0.4)] group-focus-visible:ring-2 group-focus-visible:ring-accent/60"
                style={{ '--brand': c.primaryColor } as React.CSSProperties}
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[var(--brand)] transition-transform duration-[400ms] ease-editorial group-hover:scale-x-100" />
                {c.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={withBase(c.logo)}
                    alt={c.name}
                    width={c.logoWidth}
                    height={c.logoHeight}
                    className={`w-auto object-contain ${c.id === 'digital-web-solutions' ? 'max-h-9 max-w-[5rem]' : 'max-h-5 max-w-[6rem]'}`}
                  />
                ) : (
                  <span className="font-serif text-sm text-ink">{c.name}</span>
                )}
              </span>
            </motion.a>
          </div>
        )
      })}
    </div>
  )
}
