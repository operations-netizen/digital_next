'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useTransform, type MotionValue } from 'framer-motion'
import { withBase } from '@/lib/asset'
import { useReducedMotion } from '@/lib/motion'

/**
 * Build Cycle - the engine as a ring on the dark section. Six glass chips
 * (glyph + step) sit around a thin ring with the Digital Next mark at its
 * centre; an accent arc draws itself once in view and a small dot orbits -
 * each chip lights up as the dot reaches its point, so the glow travels
 * round the engine with the dot. Under reduced motion everything is still
 * and the first chip is lit.
 *
 * Layout note: chips sit *outside* the ring, so the diagram needs roughly
 * (ring + 2 x chip) of width. Below `md` the chips stack as a list under
 * the ring instead. From `md` up the ring is inset to 52% of its box, which
 * reserves the side room the chips need even in a half-width column.
 */

type Step = { label: string; icon: ReactNode }

const steps: Step[] = [
  {
    label: 'Acquire talent',
    icon: (
      <>
        <circle cx="12" cy="8.5" r="3.5" />
        <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" />
      </>
    ),
  },
  { label: 'Build product', icon: <path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.5 5l-3 14" /> },
  {
    label: 'Acquire customers',
    icon: (
      <>
        <circle cx="12" cy="12" r="2.5" />
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8" />
      </>
    ),
  },
  {
    label: 'Generate cash flow',
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 7.5v9M9.5 10c0-1 1.1-1.6 2.5-1.6s2.5.6 2.5 1.6-1.1 1.4-2.5 1.8-2.5.8-2.5 1.8 1.1 1.6 2.5 1.6 2.5-.6 2.5-1.6" />
      </>
    ),
  },
  { label: 'Reinvest', icon: <path d="M4 17c3-1 5-5 8-7s5-2 8-6M14 4h6v6" /> },
  { label: 'Repeat', icon: <path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5" /> },
]

const SIZE = 380
const C = SIZE / 2
const R = 150
/** Ring diameter as a share of the positioning box, at md and up. */
const RING = 0.5
const ORBIT = 18 // seconds per revolution

// Node positions around the circle, starting at top (−90°), clockwise.
const nodes = steps.map((s, i) => {
  const a = (-90 + (360 / steps.length) * i) * (Math.PI / 180)
  return { ...s, x: C + R * Math.cos(a), y: C + R * Math.sin(a), i }
})

/** Node coordinate -> percentage offset within the inset ring. */
const at = (v: number) => `calc(50% + ${(((v - C) / SIZE) * RING * 100).toFixed(3)}%)`

function Ring({ inView, reduce, active, angle }: { inView: boolean; reduce: boolean | null; active: number; angle: MotionValue<number> }) {
  const dotX = useTransform(angle, (a) => C + R * Math.cos(((a - 90) * Math.PI) / 180))
  const dotY = useTransform(angle, (a) => C + R * Math.sin(((a - 90) * Math.PI) / 180))
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="w-full overflow-visible">
      <defs>
        <radialGradient id="cycleGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4F46FF" stopOpacity="0.28" />
          <stop offset="60%" stopColor="#4F46FF" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#4F46FF" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* pool inside the ring, and a faint inner ring */}
      <circle cx={C} cy={C} r={R - 4} fill="url(#cycleGlow)" />
      <circle cx={C} cy={C} r={R - 26} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={1} />
      {/* base ring */}
      <circle cx={C} cy={C} r={R} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth={1.25} />
      {/* drawing accent ring */}
      <motion.circle
        cx={C}
        cy={C}
        r={R}
        fill="none"
        stroke="#4F46FF"
        strokeWidth={2}
        strokeLinecap="round"
        transform={`rotate(-90 ${C} ${C})`}
        initial={{ pathLength: 0 }}
        animate={inView || reduce ? { pathLength: 1 } : { pathLength: 0 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
      />
      {/* orbiting dot (its angle drives which chip is lit) */}
      {!reduce && (
        <>
          <motion.circle cx={dotX} cy={dotY} r={10} fill="#4F46FF" fillOpacity={0.25} />
          <motion.circle cx={dotX} cy={dotY} r={4} fill="#4F46FF" />
        </>
      )}
      {/* nodes, the active one lit */}
      {nodes.map((n) => (
        <g key={n.label}>
          {n.i === active && <circle cx={n.x} cy={n.y} r={12} fill="#4F46FF" fillOpacity={0.18} />}
          <circle
            cx={n.x}
            cy={n.y}
            r={n.i === active ? 5 : 4}
            fill={n.i === active ? '#4F46FF' : '#0F1118'}
            stroke="#4F46FF"
            strokeWidth={1.5}
            style={{ transition: 'fill 300ms, r 300ms' }}
          />
        </g>
      ))}
    </svg>
  )
}

function Chip({ step, lit, align }: { step: Step; lit: boolean; align: 'left' | 'right' | 'center' }) {
  return (
    <span
      className={[
        'inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border py-1.5 pl-1.5 pr-4 transition-[border-color,background-color,box-shadow] duration-[500ms] ease-editorial',
        lit
          ? 'border-accent bg-accent/15 shadow-[0_0_0_0.25rem_rgba(79,70,255,0.12),0_12px_30px_-12px_rgba(79,70,255,0.7)]'
          : 'border-white/15 bg-white/[0.05]',
        align === 'right' ? 'flex-row-reverse pl-4 pr-1.5' : '',
      ].join(' ')}
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors duration-[500ms] ${
          lit ? 'bg-accent text-white' : 'bg-white/10 text-[#A5A1FF]'
        }`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
          {step.icon}
        </svg>
      </span>
      <span className={`font-serif text-[0.875rem] leading-none tracking-tight transition-colors duration-[500ms] ${lit ? 'text-white' : 'text-white/80'}`}>
        {step.label}
      </span>
    </span>
  )
}

export default function BuildCycle() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const [active, setActive] = useState(0)

  // The dot's angle round the ring (0 = top, clockwise), looping forever
  // once in view. As it comes within a few degrees of a node, that step
  // lights up - the glow follows the dot.
  const angle = useMotionValue(0)
  useEffect(() => {
    if (reduce || !inView) return
    const controls = animate(angle, 360, { duration: ORBIT, ease: 'linear', repeat: Infinity, repeatType: 'loop' })
    return () => controls.stop()
  }, [reduce, inView, angle])
  useMotionValueEvent(angle, 'change', (a) => {
    const stepDeg = 360 / steps.length
    const i = Math.round(a / stepDeg) % steps.length
    if (Math.abs(a - i * stepDeg) < 4 || Math.abs(a - 360) < 4) setActive(i)
  })

  return (
    <div ref={ref} className="mx-auto w-full max-w-[34rem]">
      {/* Radial diagram - md and up, where the chips have room beside it. */}
      <div className="relative mx-auto hidden aspect-square w-full md:block">
        <div className="absolute left-1/2 top-1/2 w-[50%] -translate-x-1/2 -translate-y-1/2">
          <Ring inView={inView} reduce={reduce} active={active} angle={angle} />
        </div>

        {/* chips (HTML, positioned over the svg for crisp type) */}
        {nodes.map((n) => {
          const centerX = Math.abs(n.x - C) < 1
          const isTop = centerX && n.y < C
          const isBottom = centerX && n.y > C
          const onLeft = n.x < C - 1
          const place = isTop
            ? '-translate-x-1/2 -translate-y-[calc(100%+0.875rem)]'
            : isBottom
              ? '-translate-x-1/2 translate-y-[0.875rem]'
              : onLeft
                ? '-translate-x-[calc(100%+0.875rem)] -translate-y-1/2'
                : 'translate-x-[0.875rem] -translate-y-1/2'
          const align = isTop || isBottom ? 'center' : onLeft ? 'right' : 'left'
          return (
            <motion.button
              type="button"
              key={n.label}
              aria-label={n.label}
              aria-pressed={n.i === active}
              onClick={() => setActive(n.i)}
              className={`absolute outline-none focus-visible:ring-2 focus-visible:ring-accent/60 rounded-full ${place}`}
              style={{ left: at(n.x), top: at(n.y) }}
              // opacity only: an animated transform would override the
              // positioning translate classes
              initial={{ opacity: 0 }}
              animate={inView || reduce ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + n.i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <Chip step={n} lit={n.i === active} align={align} />
            </motion.button>
          )
        })}

        {/* centre: the group's mark */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBase('/logo-dn.png')}
            alt="Digital Next"
            width={565}
            height={120}
            className="h-auto w-[6rem] [filter:brightness(0)_invert(1)]"
          />
          <span className="mt-3 font-mono text-[0.5625rem] uppercase tracking-meta text-white/50">
            The engine
          </span>
        </div>
      </div>

      {/* Below md: the ring stays as the visual, the steps read as chips. */}
      <div className="md:hidden">
        <div className="relative mx-auto w-full max-w-[15rem]">
          <Ring inView={inView} reduce={reduce} active={active} angle={angle} />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="font-mono text-[0.625rem] uppercase tracking-meta text-white/50">The engine</span>
          </div>
        </div>
        <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
          {nodes.map((n) => (
            <li key={n.label}>
              <Chip step={n} lit={n.i === active} align="left" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
