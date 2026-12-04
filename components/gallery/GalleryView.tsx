'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { withBase } from '@/lib/asset'
import { lifeFrames, type LifeFrame } from '@/lib/about'
import { useReducedMotion } from '@/lib/motion'
import Reveal from '@/components/ui/Reveal'
import Lightbox from '@/components/gallery/Lightbox'
import PhotoTile from '@/components/gallery/PhotoTile'

/**
 * /gallery - life at Digital Next told in three chapters rather than a
 * wall of thumbnails. Opens on a cinematic slideshow (one photo of each
 * kind, cross-fading with a slow push-in, story-style progress bars,
 * pauses on hover), then Events / Office / Launches, each with its own
 * sticky story column and a composed photo layout, and closes on a dark
 * band into careers. Every photo opens the shared lightbox.
 */

const INTERVAL = 5000
const byImage = (src: string) => lifeFrames.findIndex((f) => f.image === `/life/${src}.jpg`)

const SLIDES = ['office-lounge', 'team-outside', 'office-team', 'book-launch-office', 'dws-booth', 'office-breakout', 'summit-conversation'].map(byImage)

type Chapter = {
  id: string
  label: string
  title: React.ReactNode
  copy: string
  grid: string
  photos: { src: string; cls?: string; pos?: string }[]
}

const CHAPTERS: Chapter[] = [
  {
    id: 'events',
    label: 'Events',
    title: (
      <>
        Out in <em className="italic text-accent">the industry</em>.
      </>
    ),
    copy: "Summits, stages and booths: where our brands share what they've learned and meet the people they build for. Most recently, SEO Mastery Summit 2026.",
    grid: 'sm:grid-cols-2 sm:auto-rows-[14rem]',
    photos: [
      { src: 'dws-booth', cls: 'sm:row-span-2' },
      { src: 'dws-booth-duo', cls: 'sm:row-span-2' },
      { src: 'summit-conversation', cls: 'sm:col-span-2' },
      { src: 'dws-booth-guest', pos: 'object-[50%_35%]' },
      { src: 'summit-talk' },
    ],
  },
  {
    id: 'office',
    label: 'Office',
    title: (
      <>
        Where <em className="italic text-accent">the work</em> happens.
      </>
    ),
    copy: 'One floor, shared by the brands: open desks, teams that sit together, snooker and foosball for the break between sprints, and the occasional costume party.',
    grid: 'sm:grid-cols-2 sm:auto-rows-[14rem]',
    photos: [
      { src: 'office-lounge', cls: 'sm:col-span-2 sm:row-span-2', pos: 'object-[50%_65%]' },
      { src: 'team-outside', cls: 'sm:col-span-2 sm:row-span-2', pos: 'object-[50%_60%]' },
      { src: 'office-team', pos: 'object-[50%_45%]' },
      { src: 'office-desk-rows' },
      { src: 'office-breakout', cls: 'sm:col-span-2', pos: 'object-[50%_60%]' },
      { src: 'office-floor', cls: 'sm:col-span-2' },
      { src: 'office-halloween', cls: 'sm:col-span-2' },
      { src: 'collabx-team', cls: 'sm:row-span-2', pos: 'object-[50%_38%]' },
      { src: 'collabx-floor' },
      { src: 'collabx-desks' },
    ],
  },
  {
    id: 'launches',
    label: 'Launches',
    title: (
      <>
        Things we <em className="italic text-accent">put out</em>.
      </>
    ),
    copy: 'Digital PR Unfiltered, our book on earning attention, launched with the team and the people who helped shape it.',
    grid: 'sm:grid-cols-2 sm:auto-rows-[14rem]',
    photos: [
      { src: 'book-launch-portrait', cls: 'sm:row-span-2' },
      { src: 'book-launch-office', cls: 'sm:row-span-2' },
    ],
  },
]

export default function GalleryView() {
  const [open, setOpen] = useState<number | null>(null)
  const close = useCallback(() => setOpen(null), [])

  return (
    <>
      <section className="pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
        <div className="shell">
          <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <h1 className="display text-hero max-w-[14ch]">
                Life at <em className="italic text-accent">Digital Next</em>.
              </h1>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-muted [text-wrap:pretty]">
                The stages we speak on, the floor we work from, and the things we launch. A look behind the brands.
              </p>
              <nav aria-label="Gallery chapters" className="mt-6 flex flex-wrap gap-2">
                {CHAPTERS.map((c) => (
                  <a
                    key={c.id}
                    href={`#${c.id}`}
                    className="group inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-[0.8125rem] font-medium text-ink/75 transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white"
                  >
                    {c.label}
                    <span aria-hidden="true" className="text-accent transition-colors group-hover:text-[#A5A1FF]">&darr;</span>
                  </a>
                ))}
              </nav>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="mt-10 sm:mt-12">
            <Slideshow onOpen={setOpen} />
          </Reveal>
        </div>
      </section>

      {CHAPTERS.map((c) => (
        <section key={c.id} id={c.id} className="scroll-mt-24 border-t border-line py-16 sm:py-20 lg:py-24">
          <div className="shell grid gap-x-12 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal className="lg:sticky lg:top-28">
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.06] px-3 py-1 text-[0.75rem] font-medium text-accent">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {c.label}
                </span>
                <h2 className="display mt-5 text-[clamp(2rem,3.4vw,3rem)] leading-[1.05]">{c.title}</h2>
                <p className="mt-5 max-w-[34ch] text-[1.0625rem] leading-relaxed text-muted [text-wrap:pretty]">{c.copy}</p>
              </Reveal>
            </div>
            <ul className={`grid auto-rows-[16rem] grid-cols-1 gap-3 sm:gap-4 lg:col-span-8 ${c.grid}`}>
              {c.photos.map((p, i) => {
                const idx = byImage(p.src)
                return (
                  <Reveal as="li" key={p.src} delay={0.05 * i} className={`h-full ${p.cls ?? ''}`}>
                    <PhotoTile frame={lifeFrames[idx]} pos={p.pos} onOpen={() => setOpen(idx)} />
                  </Reveal>
                )
              })}
            </ul>
          </div>
        </section>
      ))}

      {/* Closing band */}
      <section className="relative overflow-hidden bg-[linear-gradient(160deg,#1B1D33_0%,#0F1118_70%)] text-white">
        <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,rgba(79,70,255,0.45),rgba(79,70,255,0.1)_55%,transparent)]" />
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(165,161,255,0.6),transparent)]" />
        <div className="shell relative flex flex-col items-start justify-between gap-8 py-16 sm:py-20 lg:flex-row lg:items-center">
          <Reveal>
            <h2 className="display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.05] text-white">
              Want to be in <em className="italic text-[#A5A1FF]">the next one</em>?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/careers"
              className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-[0.9375rem] font-medium text-ink transition-colors duration-300 hover:bg-accent hover:text-white"
            >
              See open roles
              <span className="text-accent transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-white">&rarr;</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <Lightbox frames={lifeFrames} index={open} onClose={close} onIndex={setOpen} />
    </>
  )
}

function Slideshow({ onOpen }: { onOpen: (i: number) => void }) {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const [progress, setProgress] = useState(0)
  const paused = useRef(false)

  // progress clock: advances only while not paused; moves to the next
  // slide when a bar fills
  useEffect(() => {
    if (reduce) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = now - last
      last = now
      if (!paused.current && !document.hidden) {
        setProgress((p) => {
          const next = p + dt / INTERVAL
          if (next >= 1) {
            setActive((a) => (a + 1) % SLIDES.length)
            return 0
          }
          return next
        })
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduce])

  const go = (i: number) => {
    setActive((i + SLIDES.length) % SLIDES.length)
    setProgress(0)
  }
  const frame: LifeFrame = lifeFrames[SLIDES[active]]

  return (
    <div
      // Height is capped by the viewport (minus the sticky nav and a little
      // air) so the whole slide fits on screen on shorter laptop displays.
      className="relative h-[min(26rem,calc(100svh-6.5rem))] min-h-[18rem] overflow-hidden rounded-3xl bg-dark shadow-[0_40px_100px_-50px_rgba(15,17,24,0.7)] sm:h-[min(32rem,calc(100svh-6.5rem))] lg:h-[min(38rem,calc(100svh-6.5rem))]"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <AnimatePresence initial={false}>
        <motion.button
          key={frame.image}
          type="button"
          aria-label={`Open photo: ${frame.caption}`}
          onClick={() => onOpen(SLIDES[active])}
          className="absolute inset-0 block cursor-zoom-in outline-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 1.1, ease: 'easeInOut' }}
        >
          {/* blurred fill so portrait and landscape shots both sit full-frame */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBase(frame.image)} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" />
          <motion.span
            className="absolute inset-0 block"
            initial={{ scale: 1 }}
            animate={{ scale: reduce ? 1 : 1.05 }}
            transition={{ duration: INTERVAL / 1000 + 1.2, ease: 'linear' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={withBase(frame.image)} alt={frame.caption} className="h-full w-full object-contain" />
          </motion.span>
        </motion.button>
      </AnimatePresence>

      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(11,13,18,0.85))]" />

      <div className="pointer-events-none absolute inset-x-5 bottom-5 sm:inset-x-8 sm:bottom-7">
        <div className="flex items-end justify-between gap-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={frame.image}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-block rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[0.75rem] font-medium text-white backdrop-blur-md">
                {frame.tag}
              </span>
              <p className="mt-3 font-serif text-2xl leading-tight tracking-tight text-white sm:text-[2rem]">{frame.caption}</p>
            </motion.div>
          </AnimatePresence>
          <div className="pointer-events-auto flex shrink-0 gap-2">
            {[
              { label: 'Previous photo', d: -1, path: 'M15 5l-7 7 7 7' },
              { label: 'Next photo', d: 1, path: 'M9 5l7 7-7 7' },
            ].map((b) => (
              <button
                key={b.label}
                type="button"
                aria-label={b.label}
                onClick={() => go(active + b.d)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white outline-none backdrop-blur-md transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                  <path d={b.path} />
                </svg>
              </button>
            ))}
          </div>
        </div>
        {/* story-style progress: past bars full, the current one filling */}
        <div className="pointer-events-auto mt-5 flex gap-1.5">
          {SLIDES.map((s, i) => (
            <button
              key={s}
              type="button"
              aria-label={`Show photo: ${lifeFrames[s].caption}`}
              aria-current={i === active}
              onClick={() => go(i)}
              className="group relative h-4 flex-1 outline-none"
            >
              <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 overflow-hidden rounded-full bg-white/25 transition-colors group-hover:bg-white/40">
                <span
                  className="absolute inset-y-0 left-0 rounded-full bg-white"
                  style={{ width: `${i < active ? 100 : i === active ? (reduce ? 100 : progress * 100) : 0}%` }}
                />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
