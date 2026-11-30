'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { withBase } from '@/lib/asset'
import { companies } from '@/lib/companies'
import { useReducedMotion } from '@/lib/motion'

/**
 * Portfolio Flywheel - the real brands sharing capabilities around a loop.
 * The brands sit as logo cards at the points of a ring; connectors between
 * neighbours draw in on view and small accent dots run every edge to show
 * the exchange. The shared
 * platform sits at the centre on a soft indigo pool. Reduced motion → a
 * static, fully-drawn diagram.
 */

const W = 600
const H = 560
const CX = 300
const CY = 292
const R = 212
const NODE = 56 // px half-size reserve for trimming the connectors

const nodes = companies.map((c, i) => {
  const a = (-90 + (360 / companies.length) * i) * (Math.PI / 180)
  return { ...c, x: CX + R * Math.cos(a), y: CY + R * Math.sin(a), i }
})

// pull the edge endpoints in so lines stop short of the cards
function trim(from: { x: number; y: number }, to: { x: number; y: number }, pad = NODE) {
  const dx = to.x - from.x
  const dy = to.y - from.y
  const len = Math.hypot(dx, dy)
  const ux = dx / len
  const uy = dy / len
  return {
    x1: from.x + ux * pad,
    y1: from.y + uy * pad,
    x2: to.x - ux * pad,
    y2: to.y - uy * pad,
  }
}

const edges = nodes.map((n, i) => ({ from: n, to: nodes[(i + 1) % nodes.length] }))

export default function PortfolioFlywheel() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const show = inView || reduce

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[37.5rem]">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible">
        <defs>
          <radialGradient id="fwGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4F46FF" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#4F46FF" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* pool at the centre and a faint ring through the brands */}
        <circle cx={CX} cy={CY} r={R - 40} fill="url(#fwGlow)" />
        <circle cx={CX} cy={CY} r={R} fill="none" stroke="#EAEAEA" strokeWidth={1} strokeDasharray="2 6" />

        {edges.map((e, i) => {
          const t = trim(e.from, e.to)
          return (
            <g key={i}>
              <line x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke="#EAEAEA" strokeWidth={1} />
              <motion.line
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke="#4F46FF"
                strokeWidth={1.5}
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={show ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                transition={{ duration: 1.1, delay: 0.2 + i * 0.2, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* travelling dot */}
              {!reduce && (
                <motion.circle
                  r={4}
                  fill="#4F46FF"
                  initial={{ cx: t.x1, cy: t.y1, opacity: 0 }}
                  animate={show ? { cx: [t.x1, t.x2], cy: [t.y1, t.y2], opacity: [0, 1, 1, 0] } : { opacity: 0 }}
                  transition={{ duration: 2.4, delay: 1 + i * 0.5, repeat: Infinity, repeatDelay: 0.8, ease: 'linear' }}
                />
              )}
            </g>
          )
        })}
      </svg>

      {/* brand cards at the points */}
      {nodes.map((n) => (
        <motion.div
          key={n.id}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${(n.x / W) * 100}%`, top: `${(n.y / H) * 100}%` }}
          initial={{ opacity: 0 }}
          animate={show ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.7, delay: n.i * 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <span
            className="flex h-14 w-[6.75rem] items-center justify-center rounded-xl border border-ink/[0.08] bg-[linear-gradient(180deg,#FFFFFF,#F3F3F8)] px-3 shadow-[0_18px_40px_-18px_rgba(17,17,17,0.35)]"
            title={n.name}
          >
            {n.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={withBase(n.logo)}
                alt={n.name}
                width={n.logoWidth}
                height={n.logoHeight}
                className={`w-auto object-contain ${
                  n.id === 'digital-web-solutions' ? 'max-h-9 max-w-[4.5rem]' : 'max-h-5 max-w-[5rem]'
                }`}
              />
            ) : (
              <span className="font-mono text-[0.625rem] tracking-widest text-ink">{n.ticker}</span>
            )}
          </span>
        </motion.div>
      ))}

      {/* centre outcome - the shared platform */}
      <motion.div
        className="pointer-events-none absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center"
        style={{ left: `${(CX / W) * 100}%`, top: `${(CY / H) * 100}%` }}
        initial={{ opacity: 0 }}
        animate={show ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 1.3 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={withBase('/logo-dn.png')} alt="Digital Next" width={565} height={120} className="h-auto w-[5.5rem]" />
        <span className="mt-3 font-mono text-[0.5625rem] uppercase tracking-meta text-muted">Shared platform</span>
        <span className="mt-1.5 max-w-[12ch] font-serif text-lg italic leading-tight tracking-tight text-accent sm:text-xl">
          everyone grows faster
        </span>
      </motion.div>
    </div>
  )
}
