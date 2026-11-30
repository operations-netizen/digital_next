import { withBase } from '@/lib/asset'
import type { LifeFrame } from '@/lib/about'

/**
 * One photo in a gallery grid: gentle zoom and lift on hover, the caption rising from the bottom (always
 * shown on touch). Optional `kind` renders as a glass pill, top-left.
 */
export default function PhotoTile({
  frame,
  onOpen,
  kind,
  pos = '',
}: {
  frame: LifeFrame
  onOpen: () => void
  kind?: string
  pos?: string
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open photo: ${frame.caption}`}
      className="group relative isolate block h-full w-full overflow-hidden rounded-2xl bg-[#F3F3F8] shadow-[0_2px_8px_-4px_rgba(17,17,17,0.08)] outline-none transition-[transform,box-shadow] duration-500 ease-editorial hover:-translate-y-1 hover:shadow-[0_28px_60px_-28px_rgba(79,70,255,0.45)] focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={withBase(frame.image)}
        alt={frame.caption}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover transition-transform duration-[900ms] ease-editorial group-hover:scale-[1.05] ${pos}`}
      />
      {kind && (
        <span className="absolute left-3.5 top-3.5 rounded-full border border-white/25 bg-[#0F1118]/[0.35] px-3 py-1 text-[0.75rem] font-medium text-white backdrop-blur-md transition-colors duration-500 group-hover:border-accent/60 group-hover:bg-accent">
          {kind}
        </span>
      )}
      <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(15,17,24,0.78))] opacity-100 transition-opacity duration-500 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100" />
      <span className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-left transition-[opacity,transform] duration-500 ease-editorial [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
        <span className="font-serif text-[1.125rem] leading-tight tracking-tight text-white">{frame.caption}</span>
        <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" className="h-3.5 w-3.5">
            <path d="M15 4h5v5M9 20H4v-5M20 4l-6 6M4 20l6-6" />
          </svg>
        </span>
      </span>
    </button>
  )
}
