'use client'

import { useRef, useState, type ReactNode } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { useReducedMotion } from '@/lib/motion'
import { hiringProcess } from '@/lib/careers'

/**
 * Hiring-process timeline - four stages on a connector that draws in indigo
 * as the section scrolls through. Each stage sits on an icon node that
 * fills indigo once the line reaches it, so the reader watches the process
 * advance. Horizontal on desktop, a vertical spine on mobile. Hover (the
 * site's language): soft tint, accent rule across the top, title nudges
 * right in accent, body darkens. Reduced motion renders it fully drawn.
 */

/** Line glyphs for the four stages, in order. */
const icons: ReactNode[] = [
  // Application - a document
  <path key="app" d="M7 3h7l4 4v14H7V3zM14 3v4h4M10 12h5M10 16h5" />,
  // Conversation - two speech bubbles
  <path key="talk" d="M4 5h11v8H9l-4 3v-3H4V5zM15 9h5v8h-1v3l-4-3h-4v-2" />,
  // Working session - a pen on a grid
  <path key="work" d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4" />,
  // Decision - a check in a circle
  <g key="decide">
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12.5l2.7 2.7L16 9.5" />
  </g>,
]

function Glyph({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export default function ProcessTimeline() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 80%', 'end 60%'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 })
  const n = hiringProcess.length
  // How many nodes the drawn line has reached. Node i sits at roughly i/n
  // of the line's length (start of its column), so it lights just after.
  const [reached, setReached] = useState(0)
  useMotionValueEvent(progress, 'change', (v) => {
    const r = Math.min(n, Math.floor(v * n + 0.98))
    setReached((prev) => (prev === r ? prev : r))
  })
  const isOn = (i: number) => reduce || i < reached

  const node = (i: number) =>
    [
      'relative z-10 flex h-12 w-12 items-center justify-center rounded-full border transition-[background-color,border-color,color,box-shadow,transform] duration-[600ms] ease-editorial group-hover/stage:scale-105',
      isOn(i)
        ? 'border-accent bg-accent text-white shadow-[0_14px_30px_-12px_rgba(79,70,255,0.75)]'
        : 'border-line bg-white text-muted shadow-[0_8px_20px_-14px_rgba(17,17,17,0.3)]',
    ].join(' ')

  return (
    <div ref={ref}>
      {/* Desktop - horizontal */}
      <div className="relative hidden lg:block">
        <span aria-hidden="true" className="absolute left-6 right-0 top-6 h-px bg-line" />
        <motion.span
          aria-hidden="true"
          className="absolute left-6 right-0 top-6 h-px origin-left bg-accent"
          style={reduce ? { scaleX: 1 } : { scaleX: progress }}
        />
        <ol className="relative grid grid-cols-4 gap-x-6">
          {hiringProcess.map((s, i) => (
            <li key={s.no} className="group/stage relative flex flex-col">
              <span className={node(i)}>
                <Glyph>{icons[i]}</Glyph>
              </span>
              <div className="relative -mx-5 mt-6 flex-1 px-5 py-6 transition-colors duration-500 ease-editorial group-hover/stage:bg-[#FAFAFC]">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-editorial group-hover/stage:scale-x-100"
                />
                <span
                  className={`block font-mono text-[0.6875rem] uppercase tracking-meta transition-colors duration-[600ms] ease-editorial ${
                    isOn(i) ? 'text-accent' : 'text-accent/60'
                  }`}
                >
                  Step {s.no}
                </span>
                <h3 className="mt-3 font-serif text-[1.65rem] font-normal leading-tight tracking-tight text-ink transition-[color,transform] duration-500 ease-editorial group-hover/stage:translate-x-1 group-hover/stage:text-accent">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-[28ch] text-[0.9375rem] leading-[1.7] text-muted transition-colors duration-500 ease-editorial group-hover/stage:text-ink/75">
                  {s.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Mobile / tablet - vertical spine */}
      <div className="relative lg:hidden">
        <span aria-hidden="true" className="absolute bottom-6 left-6 top-6 w-px bg-line" />
        <motion.span
          aria-hidden="true"
          className="absolute bottom-6 left-6 top-6 w-px origin-top bg-accent"
          style={reduce ? { scaleY: 1 } : { scaleY: progress }}
        />
        <ol className="space-y-10">
          {hiringProcess.map((s, i) => (
            <li key={s.no} className="group/stage relative flex gap-5">
              <span className={`${node(i)} shrink-0`}>
                <Glyph>{icons[i]}</Glyph>
              </span>
              <div className="pt-1">
                <span
                  className={`font-mono text-[0.6875rem] uppercase tracking-meta transition-colors duration-[600ms] ease-editorial ${
                    isOn(i) ? 'text-accent' : 'text-accent/60'
                  }`}
                >
                  Step {s.no}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-normal tracking-tight text-ink">
                  {s.title}
                </h3>
                <p className="mt-2 max-w-[46ch] text-[0.9375rem] leading-[1.65] text-muted">
                  {s.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
