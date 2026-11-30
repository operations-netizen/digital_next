/**
 * Sector marquee - the disciplines the group covers as glass chips in the
 * display serif, gliding slowly across a dark strip (every other chip in
 * italic indigo for rhythm). Says what the
 * brands do, rather than repeating their marks (which the switcher above
 * already shows). The track is laid twice so the loop is seamless; it
 * pauses on hover and stands still under reduced motion (globals.css).
 */

const ROWS: string[][] = [
  [
    'Digital marketing',
    'SEO',
    'SaaS',
    'AI',
    'Influencer partnerships',
    'Performance marketing',
    'Enterprise technology',
  ],
]

function Row({ words, reverse, offset }: { words: string[]; reverse?: boolean; offset?: boolean }) {
  const track = [...words, ...words]
  return (
    <ul
      className={[
        'flex w-max items-center gap-3 motion-reduce:animate-none sm:gap-4',
        reverse ? 'animate-marquee-reverse' : 'animate-marquee',
        'group-hover/mq:[animation-play-state:paused]',
        offset ? 'pl-16 sm:pl-24' : '',
      ].join(' ')}
    >
      {track.map((word, i) => {
        const alt = i % 2 === (offset ? 0 : 1)
        return (
          <li
            key={`${word}-${i}`}
            aria-hidden={i >= words.length ? 'true' : undefined}
            className={[
              'flex items-center gap-3 whitespace-nowrap rounded-full border px-6 py-3 transition-colors duration-300 hover:border-accent sm:px-7',
              alt ? 'border-accent/40 bg-accent/10' : 'border-white/15 bg-white/[0.05]',
            ].join(' ')}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${alt ? 'bg-[#A5A1FF]' : 'bg-white/60'}`}
            />
            <span
              className={[
                'font-serif text-[1.375rem] font-light leading-none tracking-tight sm:text-2xl',
                alt ? 'italic text-[#C9C6FF]' : 'text-white',
              ].join(' ')}
            >
              {word}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

export default function SectorMarquee() {
  const all = ROWS.flat()
  return (
    <div
      className="group/mq relative flex flex-col gap-3 overflow-hidden py-1 [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)] sm:gap-4"
      aria-label={`We cover ${all.join(', ')}`}
    >
      <Row words={ROWS[0]} />
    </div>
  )
}
