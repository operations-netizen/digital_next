'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useReducedMotion } from '@/lib/motion'
import { companies } from '@/lib/companies'
import { withBase } from '@/lib/asset'

const SPIN = 58 // seconds per revolution - calm, premium (~10% livelier)

/**
 * Premium interactive ecosystem. Digital Next sits at the center; the
 * six companies orbit on a slow, continuous rotation.
 *
 * Interaction model:
 *  - Desktop (hover-capable): hover / focus a node previews its card and
 *    pauses rotation; the card stays open while the pointer is anywhere
 *    in the orbit, so it can be moved onto the card to reach "Visit
 *    Company". Leaving the orbit closes the card and resumes rotation.
 *    No clicking required, no persistent state.
 *  - Touch (no hover): tap a node to open its card, tap another to
 *    switch, tap outside / the close control / Escape to dismiss.
 *  - Nodes never navigate. The "Visit Company" CTA inside the card is
 *    the only external link (opens in a new tab).
 *
 * All nodes and the card render from the shared `companies` array.
 * Fully keyboard-accessible; static under reduced motion.
 */
export default function EcosystemOrbit() {
  const reduce = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const [canHover, setCanHover] = useState(true) // desktop-style pointer
  const [hovering, setHovering] = useState(false) // pointer anywhere in orbit
  const [hoverId, setHoverId] = useState<string | null>(null) // previewed node (hover/focus)
  const [selectedId, setSelectedId] = useState<string | null>(null) // pinned node (touch only)

  // Hover previews win; a pinned selection only exists on touch devices.
  const activeId = hoverId ?? selectedId

  const R = 40
  const nodes = companies.map((c, i) => {
    const theta = (i / companies.length) * Math.PI * 2 - Math.PI / 2
    return {
      ...c,
      x: 50 + R * Math.cos(theta),
      y: 50 + R * Math.sin(theta),
    }
  })

  const paused =
    reduce || hovering || hoverId !== null || selectedId !== null
  const spinStyle = (reverse = false) =>
    reduce
      ? undefined
      : {
          animation: `orbit ${SPIN}s linear infinite${reverse ? ' reverse' : ''}`,
          animationPlayState: paused ? ('paused' as const) : ('running' as const),
        }

  const active = nodes.find((n) => n.id === activeId) ?? null

  // Detect whether the device previews on hover (desktop) or needs taps
  // (touch). Drives whether a node tap pins a selection.
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setCanHover(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  // Escape clears the pinned selection; click/tap outside the orbit too.
  useEffect(() => {
    if (selectedId === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedId(null)
        setHoverId(null)
      }
    }
    const onPointer = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setSelectedId(null)
        setHoverId(null)
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [selectedId])

  // The card takes the hub's place at the centre of the ring. A corner
  // placement always buried two or three of the six nodes; the centre is
  // the one spot inside the orbit that no node occupies, and it keeps the
  // connecting line from the hub to the active node readable.

  return (
    <div
      ref={containerRef}
      className="relative mx-auto aspect-square w-full max-w-[33.75rem] lg:max-w-[min(34rem,calc(100svh-11rem))]"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => {
        setHovering(false)
        setHoverId(null)
      }}
    >
      {/* Ambient halo under the orbit, and a soft indigo wash inside the
          middle ring so the system has a centre of gravity */}
      <div
        aria-hidden="true"
        className="absolute inset-[8%] rounded-full"
        style={{ boxShadow: '0 44px 140px -44px rgba(79,70,255,0.3)' }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-[12%] rounded-full bg-[radial-gradient(closest-side,rgba(79,70,255,0.16),rgba(79,70,255,0.05)_58%,transparent)]"
      />

      {/* Rings: just two - the outer one in ink and an accent ring hugging
          the hub - so the cards carry the composition. */}
      <div className="absolute inset-0 rounded-full border border-ink/[0.12]" />
      <div className="absolute inset-[36%] rounded-full border border-accent/40" />

      <div className="absolute inset-0" style={spinStyle()}>
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {nodes.map((n) => (
            <line
              key={n.id}
              x1="50"
              y1="50"
              x2={n.x}
              y2={n.y}
              stroke="#C9C6F0"
              strokeWidth="0.25"
            />
          ))}
          {/* Active spoke: draws itself from the hub out to the card */}
          {nodes.map((n) => (
            <line
              key={`a-${n.id}`}
              x1="50"
              y1="50"
              x2={n.x}
              y2={n.y}
              stroke="#4F46FF"
              strokeWidth="0.45"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={activeId === n.id ? 0 : 1}
              style={{
                transition: reduce
                  ? 'none'
                  : activeId === n.id
                    ? 'stroke-dashoffset 480ms cubic-bezier(0.16,1,0.3,1)'
                    : 'stroke-dashoffset 220ms ease-out',
              }}
            />
          ))}
        </svg>

        {nodes.map((n) => {
          const isActive = activeId === n.id
          const isSelected = selectedId === n.id
          const dim = activeId !== null && !isActive
          return (
            <div
              key={n.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
            >
              {/* Float wrapper - gentle drift, composited with counter-rotation */}
              <div
                style={
                  reduce
                    ? undefined
                    : {
                        animation: `node-float ${6 + (n.x % 3)}s ease-in-out infinite`,
                        animationDelay: `${(n.x % 5) * 0.4}s`,
                      }
                }
              >
                <motion.div
                  initial={reduce ? false : { opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.55 + nodes.indexOf(n) * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                <div style={spinStyle(true)}>
                <button
                  type="button"
                  aria-label={`View ${n.name} details`}
                  aria-pressed={canHover ? undefined : isSelected}
                  // Set on enter but DON'T clear on leave: the card stays
                  // open as the pointer travels off the node toward it.
                  // The container's onMouseLeave closes it.
                  onMouseEnter={() => setHoverId(n.id)}
                  onFocus={() => setHoverId(n.id)}
                  onBlur={() => setHoverId(null)}
                  onClick={() => {
                    // Desktop is hover-only - no persistent lock. Touch taps
                    // pin the card (and tapping the same node again closes it).
                    if (canHover) return
                    setSelectedId((prev) => (prev === n.id ? null : n.id))
                  }}
                  className={[
                    // Nodes sit on a ring at 40% radius, so half a node hangs
                    // past the container edge. At 64px that exceeds the 10%
                    // margin on viewports under ~368px (common Android
                    // widths), so the base size steps down and only grows
                    // once there is room for it.
                    // Logo cards (the same language as the platform stage
                    // further down): white, rounded, lifted on a soft shadow.
                    'flex h-12 w-24 items-center justify-center rounded-xl border bg-[linear-gradient(180deg,#FFFFFF,#F3F3F8)] outline-none transition-all duration-300 ease-editorial focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg xs:h-14 xs:w-28 sm:h-16 sm:w-32 md:h-[3.75rem] md:w-[8rem]',
                    isActive
                      ? 'scale-[1.08] border-accent shadow-[0_24px_56px_-14px_rgba(79,70,255,0.55)]'
                      : 'border-ink/[0.08] shadow-[0_22px_48px_-16px_rgba(17,17,17,0.38)] hover:border-accent/60',
                    dim ? 'opacity-30' : 'opacity-100',
                  ].join(' ')}
                >
                  {n.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={withBase(n.logo)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={n.logoWidth}
                      height={n.logoHeight}
                      className={[
                        'pointer-events-none w-auto object-contain',
                        // Square mark vs wordmarks: different caps so they
                        // read at the same optical size inside the circle.
                        n.id === 'digital-web-solutions'
                          ? 'max-h-9 max-w-[4.5rem] sm:max-h-10 sm:max-w-[5.5rem] md:max-h-11 md:max-w-[5.5rem]'
                          : 'max-h-5 max-w-[4.5rem] sm:max-h-6 sm:max-w-[5.5rem] md:max-h-6 md:max-w-[6rem]',
                      ].join(' ')}
                    />
                  ) : (
                    <span className="font-mono text-[0.6875rem] font-medium tracking-widest sm:text-xs">
                      {n.ticker}
                    </span>
                  )}
                </button>
                </div>
                </motion.div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Hub - steps aside for the detail card, which occupies the same
          centre spot. */}
      <div
        className={[
          'pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 ease-editorial',
          active ? 'opacity-0' : 'opacity-100',
        ].join(' ')}
        aria-hidden={active ? 'true' : undefined}
      >
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex h-28 w-28 items-center justify-center rounded-full bg-[linear-gradient(180deg,#6A62FF,#4F46FF)] text-white shadow-[0_32px_80px_-20px_rgba(79,70,255,0.75),0_12px_30px_-12px_rgba(17,17,17,0.35)] sm:h-32 sm:w-32 md:h-36 md:w-36">
          <span aria-hidden="true" className="absolute -inset-2.5 rounded-full border border-accent/35" />
          {!reduce && (
            <span className="absolute -inset-2.5 animate-pulse rounded-full ring-1 ring-accent/45" />
          )}
          {/* top-edge highlight for a touch of bevel */}
          <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.22),transparent_45%)]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBase('/logo-dn.png')}
            alt="Digital Next"
            width={565}
            height={120}
            className="relative h-auto w-[5.25rem] [filter:brightness(0)_invert(1)] sm:w-[5.75rem] md:w-[6.25rem]"
          />
        </motion.div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            key={active.id}
            // Centring runs through motion's own x/y, not Tailwind's
            // -translate-*: motion writes an inline `transform` for the
            // scale, and an inline transform beats the utility class.
            initial={{ opacity: 0, scale: reduce ? 1 : 0.94, x: '-50%', y: '-50%' }}
            animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
            exit={{ opacity: 0, scale: reduce ? 1 : 0.97, x: '-50%', y: '-50%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className={[
              'absolute left-1/2 top-1/2 z-20 w-[17rem] max-w-[72%] overflow-hidden rounded-2xl bg-[linear-gradient(160deg,#1B1D33_0%,#0F1118_70%)] p-5 text-left text-white shadow-[0_32px_80px_-22px_rgba(0,0,0,0.75),0_0_0_1px_rgba(255,255,255,0.1)] sm:p-6',
              // Room for the close affordance, which only exists on touch.
              selectedId !== null ? 'pt-10 sm:pt-10' : '',
            ].join(' ')}
          >
            {selectedId !== null && (
              <button
                type="button"
                aria-label="Close brand details"
                onClick={() => {
                  setSelectedId(null)
                  setHoverId(null)
                }}
                className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full text-white/60 transition-colors duration-200 hover:bg-white/10 hover:text-white"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path
                    d="M2.5 2.5l7 7M9.5 2.5l-7 7"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            )}

            {/* Brand-colour rule drawing across the top edge, and a pool of
                the same colour in the top-right corner, so each card is
                tinted by its own brand (indigo stays for the group). */}
            <motion.span
              aria-hidden="true"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left"
              style={{ background: active.primaryColor }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-14 h-44 w-44 rounded-full"
              style={{
                background: `radial-gradient(closest-side, ${active.primaryColor}66, ${active.primaryColor}1A 55%, transparent)`,
              }}
            />

            {/* Logo chip + founded */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-center justify-between gap-3"
            >
              <span className="flex h-10 items-center rounded-lg bg-white px-3">
                {active.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={withBase(active.logo)}
                    alt=""
                    width={active.logoWidth}
                    height={active.logoHeight}
                    className={
                      active.id === 'digital-web-solutions'
                        ? 'h-7 w-auto object-contain'
                        : 'h-4 w-auto max-w-[5.5rem] object-contain'
                    }
                  />
                ) : (
                  <span className="font-serif text-sm text-ink">{active.name}</span>
                )}
              </span>
              <span className="font-mono text-[0.5625rem] uppercase tracking-meta text-white/45">
                {active.founded ? `Est. ${active.founded}` : active.status}
              </span>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <h3 className="mt-4 font-serif text-xl font-light leading-tight tracking-tighter text-white sm:text-[1.375rem]">
                {active.name}
              </h3>
              <span className="mt-1 block font-mono text-[0.5625rem] uppercase tracking-meta text-[#A5A1FF]">
                {active.category}
              </span>
              <p className="mt-3 text-[0.8125rem] leading-relaxed text-white/70">{active.mission}</p>
            </motion.div>

            {/* Meta + CTA */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4"
            >
              {/* What it does, as quiet outlined tags */}
              <div className="flex flex-wrap gap-1.5">
                {active.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-white/60"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={active.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group/cta inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-[0.8125rem] font-medium text-ink outline-none transition-colors duration-300 ease-editorial hover:bg-[#E9E8FF] focus-visible:ring-2 focus-visible:ring-accent/60"
              >
                Visit Brand
                <span className="text-accent transition-transform duration-300 ease-out group-hover/cta:translate-x-0.5">
                  &rarr;
                </span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
