'use client'

import { useState } from 'react'
import Link from 'next/link'
import Reveal from '@/components/ui/Reveal'
import Lightbox from '@/components/gallery/Lightbox'
import PhotoTile from '@/components/gallery/PhotoTile'
import { lifeFrames } from '@/lib/about'

/**
 * /about preview of life at Digital Next: one photo of each kind - community,
 * keynotes, launches, workspace, exhibitions, plus the CollabX floor. Four
 * columns on desktop: the tall stage shot in column two, single tiles
 * around it, and the CollabX floor as a wide tile across the bottom right.
 * Each carries its kind as a small glass pill; the full set lives on
 * /gallery.
 */
const PREVIEW: { image: string; kind: string; cls: string; pos?: string }[] = [
  { image: '/life/team-outside.jpg', kind: 'Community', cls: 'sm:col-span-2 lg:col-span-1 lg:col-start-1 lg:row-start-1', pos: 'object-[50%_65%]' },
  { image: '/life/on-stage.jpg', kind: 'Keynotes', cls: 'sm:row-span-2 lg:col-start-2 lg:row-span-2 lg:row-start-1', pos: 'object-[50%_40%]' },
  { image: '/life/book-launch-office.jpg', kind: 'Launches', cls: 'lg:col-start-3 lg:row-start-1', pos: 'object-[50%_55%]' },
  { image: '/life/office-breakout.jpg', kind: 'Workspace', cls: 'lg:col-start-1 lg:row-start-2', pos: 'object-[50%_60%]' },
  { image: '/life/dws-booth.jpg', kind: 'Exhibitions', cls: 'sm:col-span-2 lg:col-span-1 lg:col-start-4 lg:row-start-1', pos: 'object-[50%_40%]' },
  { image: '/life/collabx-desks.jpg', kind: 'CollabX', cls: 'sm:col-span-2 lg:col-span-2 lg:col-start-3 lg:row-start-2', pos: 'object-[50%_32%]' },
]
const frames = PREVIEW.map((p) => lifeFrames.find((f) => f.image === p.image)!)

export default function LifeGallery() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="py-14 sm:py-16 lg:py-20">
      <div className="shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <h2 className="display max-w-[18ch] text-statement">
              How the work <em className="italic text-accent">actually feels</em>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2.5 rounded-full border border-ink/20 px-5 py-2.5 text-[0.9375rem] font-medium text-ink transition-[background-color,border-color,color] duration-300 ease-editorial hover:border-ink hover:bg-ink hover:text-white"
            >
              View the gallery
              <span className="text-accent transition-[transform,color] duration-300 ease-editorial group-hover:translate-x-1 group-hover:text-[#A5A1FF]">&rarr;</span>
            </Link>
          </Reveal>
        </div>

        <ul className="mt-10 grid auto-rows-[15rem] grid-cols-1 gap-3 sm:mt-12 sm:auto-rows-[13rem] sm:grid-cols-2 sm:gap-4 lg:auto-rows-[16rem] lg:grid-cols-[1.3fr_1fr_1.3fr_1.3fr] lg:gap-5">
          {PREVIEW.map((p, i) => (
            <Reveal as="li" key={p.image} delay={0.06 * i} className={`h-full ${p.cls}`}>
              <PhotoTile frame={frames[i]} kind={p.kind} pos={p.pos} onOpen={() => setOpen(i)} />
            </Reveal>
          ))}
        </ul>
      </div>
      <Lightbox frames={frames} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  )
}
