import { withBase } from '@/lib/asset'
import Link from 'next/link'
import Eyebrow from '@/components/ui/Eyebrow'
import Reveal from '@/components/ui/Reveal'
import TextReveal from '@/components/ui/TextReveal'
import { companies } from '@/lib/companies'
import { quickStats } from '@/lib/site'

const principles: {
  no: string
  title: string
  body: string
  cta: string
  href: string
  icon: React.ReactNode
}[] = [
  {
    no: '01',
    title: 'Long-term ownership',
    body: 'We keep the brands we build and measure success in decades, not exits.',
    cta: 'Our approach',
    href: '/about',
    // infinity loop
    icon: (
      <path d="M12 12c-1.8-2.4-3.2-3.6-5-3.6a3.6 3.6 0 100 7.2c1.8 0 3.2-1.2 5-3.6zm0 0c1.8 2.4 3.2 3.6 5 3.6a3.6 3.6 0 100-7.2c-1.8 0-3.2 1.2-5 3.6z" />
    ),
  },
  {
    no: '02',
    title: 'Shared expertise',
    body: 'Capital, engineering, and talent move freely across every brand in the group.',
    cta: 'How we operate',
    href: '/about',
    // overlapping circles
    icon: (
      <>
        <circle cx="9" cy="12" r="5.5" />
        <circle cx="15" cy="12" r="5.5" />
      </>
    ),
  },
  {
    no: '03',
    title: 'Independent brands',
    body: 'Each business keeps its own brand, team, and roadmap. Autonomy by design.',
    cta: 'Explore brands',
    href: '/#portfolio',
    // flag
    icon: <path d="M6 21V4M6 4h11l-2.5 3.5L17 11H6" />,
  },
]

export default function WhoWeAre() {
  return (
    <section
      id="who-we-are"
      className="scroll-mt-24 pt-16 sm:pt-20 lg:pt-24"
    >
      <div className="shell">
        {/* Section label. No rule of its own: the AnimatedDivider closing the
            stats strip above is the seam (a second rule here doubled it). */}
        <Reveal>
          <Eyebrow>Who we are</Eyebrow>
        </Reveal>

        {/* Two columns. Left: statement, then the logo wall beneath it.
            Right: one continuous reading column - standfirst, a hairline,
            body, CTA - spanning both rows and starting level with the
            headline, so nothing is stretched apart to meet the wall's
            edges. The brands as a logo wall make "independent brands"
            concrete. On phones: statement, copy, wall (DOM order). */}
        <div className="mt-6 grid gap-y-8 lg:grid-cols-2 lg:gap-x-24 lg:gap-y-12">
          <div className="lg:col-start-1 lg:row-start-1">
            <TextReveal
              as="h2"
              className="display text-statement max-w-[15ch] [text-wrap:balance]"
              lines={[
                <>Independent brands.</>,
                <>
                  <em className="italic text-accent">One shared ambition.</em>
                </>,
              ]}
            />
          </div>

          {/* Row 1, right: the standfirst, level with the headline */}
          <Reveal delay={0.15} className="lg:col-start-2 lg:row-start-1 lg:mt-[0.875rem]">
            <p className="text-xl leading-[1.5] tracking-[-0.01em] text-ink sm:text-[1.375rem]">
              Digital Next is a multi-brand digital services and technology
              group - one identity, many specialist companies, each built to
              last.
            </p>
          </Reveal>

          {/* Row 2, right: the fact sheet grows to the logo wall's height
              (rows share the extra space evenly) and the link sits on the
              wall's bottom edge, so the two columns mirror each other. */}
          <div className="flex flex-col lg:col-start-2 lg:row-start-2">
            {/* Fact sheet: the group at a glance on a light panel with an
                accent top rule (the foundation-band treatment from /about) -
                the paper-and-ink counterpart to the dark card in the brands
                section. Rows are label / value pairs in two columns. */}
            <Reveal delay={0.2} className="flex flex-1 flex-col">
              <dl className="grid flex-1 auto-rows-fr border border-t-2 border-line border-t-accent bg-[#F6F6FA] sm:grid-cols-2">
                {[
                  { label: 'Established', value: '2017' },
                  { label: 'Model', value: 'Build, acquire, scale' },
                  ...quickStats.map((q) => ({ label: q.label, value: `${q.value}${q.suffix}` })),
                ].map((row, i) => (
                  <div
                    key={row.label}
                    className={[
                      'flex items-center justify-between gap-4 px-5 py-3.5 sm:px-6',
                      i > 0 ? 'border-t border-line' : '',
                      i % 2 === 1 ? 'sm:border-l' : '',
                      i < 2 ? 'sm:border-t-0' : '',
                    ].join(' ')}
                  >
                    <dt className="font-mono text-[0.625rem] uppercase tracking-meta text-muted">{row.label}</dt>
                    <dd className="font-serif text-lg leading-none tracking-tight text-ink">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.3} className="mt-8 lg:mt-auto lg:pt-8">
              <Link
                href="/brands"
                className="group flex w-fit items-center gap-2.5 text-[0.9375rem] font-medium leading-snug text-ink transition-colors duration-[250ms] ease-editorial hover:text-accent"
              >
                <span className="relative">
                  Explore Our Brands
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-[250ms] ease-editorial group-hover:scale-x-100" />
                </span>
                <span className="text-accent transition-transform duration-[250ms] ease-editorial group-hover:translate-x-[0.3125rem]">
                  &rarr;
                </span>
              </Link>
            </Reveal>
          </div>

          {/* Logo wall: white cards (the same language as the orbit and the
              platform stage), 3 across with a short last row centred. Marks
              in their own colours; on hover the card lifts and turns black,
              the mark goes white, a rule in the brand's own colour draws
              across the top with a pool of that colour in the corner, and
              the brand's category fades in beneath. Each opens its site. */}
          <Reveal delay={0.25} className="lg:col-start-1 lg:row-start-2">
            <ul className="grid grid-cols-6 gap-3 sm:gap-4">
              {companies.map((c, i) => {
                const rem = companies.length % 3
                const lastRowStart = companies.length - rem
                const centred =
                  rem > 0 && i === lastRowStart ? (rem === 2 ? 'col-start-2' : 'col-start-3') : ''
                return (
                  <li key={c.id} className={`col-span-2 ${centred}`}>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${c.name} - ${c.category} (opens in a new tab)`}
                      className="group relative flex h-24 items-center justify-center overflow-hidden rounded-xl border border-line bg-[linear-gradient(180deg,#FFFFFF,#F7F7FA)] px-4 shadow-[0_2px_8px_-4px_rgba(17,17,17,0.06)] outline-none transition-[transform,background-color,border-color,box-shadow] duration-[400ms] ease-editorial hover:-translate-y-1 hover:border-dark hover:bg-dark hover:bg-none hover:shadow-[0_24px_48px_-20px_rgba(15,17,24,0.5)] focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 sm:h-28"
                    >
                      {/* brand-colour rule drawing across the top edge */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-[500ms] ease-editorial group-hover:scale-x-100 group-focus-visible:scale-x-100"
                        style={{ background: c.primaryColor }}
                      />
                      {/* pool of the brand colour in the top-right corner */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full opacity-0 transition-opacity duration-[500ms] ease-editorial group-hover:opacity-100 group-focus-visible:opacity-100"
                        style={{
                          background: `radial-gradient(closest-side, ${c.primaryColor}59, ${c.primaryColor}14 55%, transparent)`,
                        }}
                      />
                      {c.logo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={withBase(c.logo)}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          width={c.logoWidth}
                          height={c.logoHeight}
                          className={[
                            'relative w-auto object-contain transition-[filter,transform] duration-[400ms] ease-editorial group-hover:-translate-y-1.5 group-focus-visible:-translate-y-1.5',
                            // On the black card the mark turns white. RankWatch's
                            // icon is a white glyph on a green disc, which a flat
                            // white fill would blank out, so it goes to light grey.
                            c.id === 'rankwatch'
                              ? 'group-hover:[filter:grayscale(1)_invert(1)_brightness(1.6)] group-focus-visible:[filter:grayscale(1)_invert(1)_brightness(1.6)]'
                              : 'group-hover:[filter:brightness(0)_invert(1)] group-focus-visible:[filter:brightness(0)_invert(1)]',
                            // Square mark vs wordmarks need different heights to
                            // read at the same optical size.
                            c.id === 'digital-web-solutions'
                              ? 'max-h-10 max-w-[5rem] sm:max-h-12 sm:max-w-[6rem]'
                              : 'max-h-5 max-w-[5.5rem] sm:max-h-6 sm:max-w-[7.5rem]',
                          ].join(' ')}
                        />
                      ) : (
                        <span className="relative font-serif text-base leading-none tracking-tight text-ink transition-[color,transform] duration-[400ms] group-hover:-translate-y-1.5 group-hover:text-white sm:text-lg">
                          {c.name}
                        </span>
                      )}
                      {/* category, revealed beneath the mark on hover */}
                      <span className="pointer-events-none absolute inset-x-3 bottom-3 translate-y-1 text-center font-mono text-[0.5625rem] uppercase tracking-meta text-white/60 opacity-0 transition-[opacity,transform] duration-[400ms] ease-editorial group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                        {c.category}
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>

      </div>

      {/* Strategic principles: a full-bleed dark band (the site's `dark`, as
          in Philosophy and the footer) that closes the section. Content sits
          on the shell; the cell grid is pulled out by its own padding
          (negative margin) so text aligns with the page while each cell's
          hover lift spans its full width. data-nav-dark flips the nav while
          it passes under the band. */}
      <div data-nav-dark className="mt-16 bg-dark text-white lg:mt-20">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col gap-2 border-b border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
              <Eyebrow className="text-white">Our principles</Eyebrow>
              <p className="text-[0.875rem] text-white/85">
                Three ideas behind every brand in the group.
              </p>
            </div>
          </Reveal>

          <div className="-mx-6 grid divide-y divide-white/10 sm:-mx-8 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:-mx-10">
            {principles.map((p, i) => (
              <Reveal key={p.no} delay={i * 0.12} className="h-full">
                <Link
                  href={p.href}
                  className="group relative flex h-full flex-col overflow-hidden px-6 py-10 outline-none transition-colors duration-[400ms] ease-editorial hover:bg-white/[0.04] focus-visible:bg-white/[0.04] sm:px-8 sm:py-12 lg:px-10 lg:py-14"
                >
                  {/* Soft accent glow rising from the bottom on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 left-1/2 h-72 w-[120%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(79,70,255,0.16),rgba(79,70,255,0.05)_55%,transparent)] opacity-0 transition-opacity duration-[600ms] ease-editorial group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                  {/* Accent bar drawing across the top on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-[500ms] ease-editorial group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                  {/* Big faint index in the corner, lifting into the accent on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-6 right-4 font-serif text-[9rem] font-light leading-none tracking-tightest text-white/[0.05] transition-[color,transform] duration-[600ms] ease-editorial group-hover:-translate-y-2 group-hover:text-white/[0.09] sm:text-[10rem]"
                  >
                    {p.no}
                  </span>

                  {/* Glyph in a ring + small index */}
                  <div className="relative flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition-[border-color,color] duration-[500ms] ease-editorial group-hover:border-accent group-hover:text-[#A5A1FF]">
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
                        {p.icon}
                      </svg>
                    </span>
                    <span className="font-mono text-[0.6875rem] tracking-meta text-accent transition-transform duration-[500ms] ease-editorial group-hover:translate-x-1">
                      {p.no}
                    </span>
                  </div>
                  <h3 className="relative mt-7 font-serif text-[1.375rem] font-light leading-[1.2] tracking-tight text-white transition-transform duration-[500ms] ease-editorial group-hover:translate-x-1 lg:text-[1.5rem]">
                    {p.title}
                  </h3>
                  <p className="relative mt-3 max-w-[36ch] text-[0.9375rem] leading-relaxed text-white/60 transition-colors duration-[500ms] ease-editorial group-hover:text-white/80 [text-wrap:pretty]">
                    {p.body}
                  </p>

                  {/* CTA pinned so all three align */}
                  <span className="relative mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.875rem] font-medium text-white/85 transition-colors duration-[250ms] ease-editorial group-hover:text-white group-focus-visible:text-white">
                    <span className="relative">
                      {p.cta}
                      <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-[250ms] ease-editorial group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                    </span>
                    <span className="text-accent transition-transform duration-[250ms] ease-editorial group-hover:translate-x-[0.3125rem]">
                      &rarr;
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
