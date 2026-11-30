'use client'

import { useRef } from 'react'
import { useReducedMotion } from '@/lib/motion'
import { companies } from '@/lib/companies'
import { withBase } from '@/lib/asset'

/**
 * Platform stage for the "How we operate" intro - the holding-company
 * model as a diagram. A wide shared-platform slab (capital, technology,
 * talent) drawn in front-on perspective; the brand logos stand above it
 * in their real colours on white cards, upright and legible, with Digital
 * Next on an indigo card at the centre of the front row as the anchor.
 * Each card floats with a soft drop shadow and a faint reflection on the
 * glossy slab. The title sits centred just above the
 * slab. Pure SVG + CSS: the slab fades in, the marks follow, then bob
 * gently. Static under reduced motion.
 */

const EASE = 'cubic-bezier(0.16,1,0.3,1)'

// Slab geometry (screen px, relative to its centre): a trapezoid top face
// with a front face beneath it for thickness.
const BACK_Y = -70
const FRONT_Y = 74
const BACK_HALF = 152
const FRONT_HALF = 194
const THICK = 14
// Card size (brand logos sit in their real colours on a white card; the
// Digital Next card is indigo with the mark in white) and the logo box
// inside it
const LW = 92
const LH = 44
const DN_W = 124
const DN_H = 44
const PAD_X = 12
const PAD_Y = 10
const RADIUS = 8
// Row placement (screen px, relative to the slab's centre)
const ROW_BACK = -38
const ROW_FRONT = 32
const SHADOW_DROP = 30

// Half-width of the slab's top face at a given y (linear between edges)
const halfAt = (y: number) =>
  BACK_HALF + ((y - BACK_Y) / (FRONT_Y - BACK_Y)) * (FRONT_HALF - BACK_HALF)

const WHITE = 'brightness(0) invert(1)'
const LIFT = 'drop-shadow(0 0.75rem 0.625rem rgba(0,0,0,0.5))'

type Mark = {
  key: string
  logo: string
  w: number
  h: number
  tone: string
  x: number
  y: number
  hub?: boolean
  fallback: string
}

export default function EcosystemConstellation() {
  const reduce = useReducedMotion()
  const wrapRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)

  // Back row: the first ceil(n/2) brands. Front row: the rest, with the
  // Digital Next mark inserted at the centre as the anchor of the group.
  const n = companies.length
  const back = companies.slice(0, Math.ceil(n / 2))
  const rest = companies.slice(back.length)
  const frontItems = [
    ...rest.slice(0, Math.ceil(rest.length / 2)),
    null, // Digital Next
    ...rest.slice(Math.ceil(rest.length / 2)),
  ]
  const place = (items: (typeof companies[number] | null)[], y: number): Mark[] => {
    const cols = items.length
    const gap = Math.min((halfAt(y) * 2 - LW - 16) / Math.max(cols - 1, 1), 136)
    return items.map((c, j) => {
      const x = (-(cols - 1) * gap) / 2 + j * gap
      if (!c)
        return {
          key: 'digital-next',
          logo: withBase('/logo-dn.png'),
          w: DN_W,
          h: DN_H,
          tone: WHITE,
          x,
          y,
          hub: true,
          fallback: 'Digital Next',
        }
      return {
        key: c.id,
        logo: c.logo ? withBase(c.logo) : '',
        w: LW,
        h: LH,
        tone: 'none',
        x,
        y,
        fallback: c.ticker,
      }
    })
  }
  const marks = [...place(back, ROW_BACK), ...place(frontItems, ROW_FRONT)]

  const CX = 200
  const CY = 222
  const topFace = `${-BACK_HALF},${BACK_Y} ${BACK_HALF},${BACK_Y} ${FRONT_HALF},${FRONT_Y} ${-FRONT_HALF},${FRONT_Y}`
  const frontFace = `${-FRONT_HALF},${FRONT_Y} ${FRONT_HALF},${FRONT_Y} ${FRONT_HALF},${FRONT_Y + THICK} ${-FRONT_HALF},${FRONT_Y + THICK}`

  // Very subtle pointer parallax - direct style writes, no re-render.
  const onMove = (e: React.MouseEvent) => {
    if (reduce || !wrapRef.current || !innerRef.current) return
    const r = wrapRef.current.getBoundingClientRect()
    const dx = (e.clientX - (r.left + r.width / 2)) / r.width
    const dy = (e.clientY - (r.top + r.height / 2)) / r.height
    innerRef.current.style.transform = `translate(${dx * 8}px, ${dy * 8}px)`
  }
  const onLeave = () => {
    if (innerRef.current) innerRef.current.style.transform = 'translate(0,0)'
  }

  const fade = (delay: number) =>
    reduce
      ? undefined
      : { opacity: 0, animation: `hero-fade 0.8s ${EASE} ${delay}s forwards` }
  // Marks bob gently (node-float, shared with the hero orbit), each on its
  // own period so they drift out of phase.
  const bob = (i: number) =>
    reduce
      ? undefined
      : {
          animation: `node-float ${5.2 + (i % 3) * 0.9}s ease-in-out ${(i * 0.7) % 3}s infinite`,
        }

  return (
    <div
      ref={wrapRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-[28.75rem]"
    >
      <div
        ref={innerRef}
        className="h-full w-full transition-transform duration-500 ease-out"
      >
        <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible">
          <defs>
            <radialGradient id="stackGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#4F46FF" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#4F46FF" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#4F46FF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#4F46FF" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="slabTop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4F46FF" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#4F46FF" stopOpacity="0.26" />
            </linearGradient>
            {/* Reflection fade: opaque at the mark's foot, gone a little
                further down. Used in each mark's own coordinate space. */}
            <linearGradient id="reflFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id="reflMask" maskContentUnits="userSpaceOnUse">
              <rect x="-80" y="0" width="160" height="34" fill="url(#reflFade)" />
            </mask>
            <linearGradient id="cardFace" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#EEEEF4" />
            </linearGradient>
            <linearGradient id="hubFace" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6A62FF" />
              <stop offset="100%" stopColor="#4F46FF" />
            </linearGradient>
          </defs>

          {/* Title, centred just above the slab */}
          <g style={fade(0.1)}>
            <text
              x={CX}
              y={CY + BACK_Y - 46}
              textAnchor="middle"
              fill="#fff"
              fillOpacity="0.92"
              style={{ font: '300 15px var(--font-serif), serif', letterSpacing: '-0.01em' }}
            >
              One platform. Five brands.
            </text>
            <text
              x={CX}
              y={CY + BACK_Y - 30}
              textAnchor="middle"
              fill="#fff"
              fillOpacity="0.4"
              style={{ font: '500 7.5px var(--font-mono), monospace', letterSpacing: '0.22em' }}
            >
              THE DIGITAL NEXT MODEL
            </text>
          </g>

          <g transform={`translate(${CX}, ${CY})`}>
            {/* Glow pooling under the slab */}
            <ellipse cx="0" cy={FRONT_Y - 10} rx="230" ry="90" fill="url(#stackGlow)" style={fade(0.3)} />

            {/* Slab: front face for thickness, then the top face */}
            <g style={fade(0.35)}>
              <polygon points={frontFace} fill="#4F46FF" fillOpacity="0.5" />
              <polygon
                points={topFace}
                fill="url(#slabTop)"
                stroke="#4F46FF"
                strokeOpacity="0.7"
                strokeWidth="1"
                strokeLinejoin="round"
              />
            </g>

            {/* Slab label beneath it */}
            <g style={fade(0.6)}>
              <text
                x="0"
                y={FRONT_Y + THICK + 30}
                textAnchor="middle"
                fill="#fff"
                fillOpacity="0.85"
                style={{ font: '500 9px var(--font-mono), monospace', letterSpacing: '0.24em' }}
              >
                SHARED PLATFORM
              </text>
              <text
                x="0"
                y={FRONT_Y + THICK + 46}
                textAnchor="middle"
                fill="#fff"
                fillOpacity="0.4"
                style={{ font: '500 7.5px var(--font-mono), monospace', letterSpacing: '0.2em' }}
              >
                CAPITAL · TECHNOLOGY · TALENT
              </text>
            </g>

            {/* Marks standing above the slab, back row then front */}
            {marks.map((m, i) => (
              <g key={m.key} style={fade(0.7 + i * 0.12)}>
                {/* ground: the hub gets an accent pool, brands a soft shadow */}
                {m.hub ? (
                  <ellipse cx={m.x} cy={m.y + SHADOW_DROP} rx="84" ry="18" fill="url(#hubGlow)" />
                ) : (
                  <ellipse cx={m.x} cy={m.y + SHADOW_DROP} rx={m.w * 0.4} ry={m.w * 0.09} fill="#000" fillOpacity="0.22" />
                )}
                {/* Position and bob live on separate groups: a CSS
                    animation's transform would replace an SVG transform
                    attribute on the same element. */}
                <g transform={`translate(${m.x}, ${m.y})`}>
                  <g style={bob(i)}>
                    {m.logo ? (
                      <>
                        {/* reflection on the slab: the card flipped around its foot */}
                        <g transform={`translate(0, ${m.h / 2})`} mask="url(#reflMask)">
                          <g transform="scale(1,-1)">
                            <rect
                              x={-m.w / 2}
                              y={-m.h}
                              width={m.w}
                              height={m.h}
                              rx={RADIUS}
                              fill={m.hub ? 'url(#hubFace)' : 'url(#cardFace)'}
                            />
                            <image
                              href={m.logo}
                              x={-m.w / 2 + PAD_X}
                              y={-m.h + PAD_Y}
                              width={m.w - PAD_X * 2}
                              height={m.h - PAD_Y * 2}
                              preserveAspectRatio="xMidYMid meet"
                              style={{ filter: m.tone }}
                            />
                          </g>
                        </g>
                        {/* the card, lifted with a soft shadow */}
                        <g style={{ filter: LIFT }}>
                          <rect
                            x={-m.w / 2}
                            y={-m.h / 2}
                            width={m.w}
                            height={m.h}
                            rx={RADIUS}
                            fill={m.hub ? 'url(#hubFace)' : 'url(#cardFace)'}
                          />
                          {/* top-edge highlight for a touch of bevel */}
                          <line
                            x1={-m.w / 2 + RADIUS}
                            y1={-m.h / 2 + 0.5}
                            x2={m.w / 2 - RADIUS}
                            y2={-m.h / 2 + 0.5}
                            stroke="#fff"
                            strokeOpacity={m.hub ? 0.35 : 0.9}
                            strokeWidth="1"
                          />
                          <image
                            href={m.logo}
                            x={-m.w / 2 + PAD_X}
                            y={-m.h / 2 + PAD_Y}
                            width={m.w - PAD_X * 2}
                            height={m.h - PAD_Y * 2}
                            preserveAspectRatio="xMidYMid meet"
                            style={{ filter: m.tone }}
                          />
                        </g>
                      </>
                    ) : (
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="#fff"
                        style={{ font: '300 20px var(--font-serif), serif', letterSpacing: '-0.01em' }}
                      >
                        {m.fallback}
                      </text>
                    )}
                  </g>
                </g>
              </g>
            ))}
          </g>
        </svg>
      </div>
    </div>
  )
}
