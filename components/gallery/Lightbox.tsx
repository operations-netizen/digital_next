'use client'

import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { withBase } from '@/lib/asset'
import type { LifeFrame } from '@/lib/about'
import { useReducedMotion } from '@/lib/motion'

/**
 * Full-screen photo viewer shared by the /about preview and /gallery.
 * Arrows / Esc / click-out to close; locks page scroll while open.
 */
export default function Lightbox({
  frames,
  index,
  onClose,
  onIndex,
}: {
  frames: LifeFrame[]
  index: number | null
  onClose: () => void
  onIndex: (i: number) => void
}) {
  const reduce = useReducedMotion()
  const current = index === null ? null : frames[index]

  useEffect(() => {
    if (index === null) return
    const step = (d: number) => onIndex((index + d + frames.length) % frames.length)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [index, frames.length, onClose, onIndex])

  return (
    <AnimatePresence>
      {current && index !== null && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B0D12]/[0.94] p-4 backdrop-blur-sm sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
        >
          <motion.figure
            key={current.image}
            className="relative flex max-h-full max-w-[72rem] flex-col items-center"
            initial={reduce ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={withBase(current.image)}
              alt={current.caption}
              className="max-h-[78vh] w-auto rounded-2xl object-contain shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)]"
            />
            <figcaption className="mt-5 flex w-full items-center justify-between gap-6 text-white">
              <span className="font-serif text-xl tracking-tight">{current.caption}</span>
              <span className="rounded-full border border-white/20 px-3 py-1 text-[0.75rem] font-medium text-[#C9C6FF]">{current.tag}</span>
            </figcaption>
          </motion.figure>

          {[
            { label: 'Previous photo', d: -1, path: 'M15 5l-7 7 7 7', side: 'left-3 sm:left-6' },
            { label: 'Next photo', d: 1, path: 'M9 5l7 7-7 7', side: 'right-3 sm:right-6' },
          ].map((b) => (
            <button
              key={b.label}
              type="button"
              aria-label={b.label}
              onClick={(e) => {
                e.stopPropagation()
                onIndex((index + b.d + frames.length) % frames.length)
              }}
              className={`absolute top-1/2 ${b.side} flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white outline-none backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/60`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                <path d={b.path} />
              </svg>
            </button>
          ))}
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white outline-none backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/60 sm:right-6 sm:top-6"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" className="h-4 w-4" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
