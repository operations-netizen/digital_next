import { pageMetadata } from '@/lib/seo'
import Link from 'next/link'
import Reveal from '@/components/ui/Reveal'
import TextReveal from '@/components/ui/TextReveal'
import Button from '@/components/ui/Button'
import HeroArc from '@/components/how-we-build/HeroArc'
import BuildTimeline from '@/components/how-we-build/BuildTimeline'
import BuildCycle from '@/components/how-we-build/BuildCycle'
import PortfolioFlywheel from '@/components/how-we-build/PortfolioFlywheel'

export const metadata = pageMetadata({
  title: 'How We Build',
  description:
    'The operating system behind Digital Next - how we found, back, and scale internet companies designed to compound for decades.',
  path: '/how-we-build',
})

const principles: { title: string; body: string; icon: React.ReactNode }[] = [
  {
    title: 'Own for decades',
    body: 'We buy and build to hold. No fund clock, no forced exit - time is the advantage we compound.',
    // infinity loop
    icon: (
      <path d="M12 12c-1.8-2.4-3.2-3.6-5-3.6a3.6 3.6 0 100 7.2c1.8 0 3.2-1.2 5-3.6zm0 0c1.8 2.4 3.2 3.6 5 3.6a3.6 3.6 0 100-7.2c-1.8 0-3.2 1.2-5 3.6z" />
    ),
  },
  {
    title: 'Back operators',
    body: 'Brands are run by the people closest to the customer, with real ownership and real authority.',
    icon: (
      <>
        <circle cx="12" cy="8.5" r="3.5" />
        <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" />
      </>
    ),
  },
  {
    title: 'Share resources',
    body: 'Capital, engineering, hiring, and distribution move across the group so every brand moves faster.',
    icon: (
      <>
        <path d="M12 3l8 4.5-8 4.5-8-4.5L12 3z" />
        <path d="M4 12l8 4.5 8-4.5M4 16.5L12 21l8-4.5" />
      </>
    ),
  },
  {
    title: 'Protect independence',
    body: 'Each business keeps its brand, product, and culture. We add strength without adding bureaucracy.',
    // shield
    icon: <path d="M12 3l7 3v5.5c0 4.5-3 8.2-7 9.5-4-1.3-7-5-7-9.5V6l7-3z" />,
  },
]

const platform: { name: string; note: string; icon: React.ReactNode }[] = [
  {
    name: 'Capital',
    note: 'Patient, permanent funding.',
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 7.5v9M9.5 10c0-1 1.1-1.6 2.5-1.6s2.5.6 2.5 1.6-1.1 1.4-2.5 1.8-2.5.8-2.5 1.8 1.1 1.6 2.5 1.6 2.5-.6 2.5-1.6" />
      </>
    ),
  },
  {
    name: 'Engineering',
    note: 'Shared infrastructure and platforms.',
    icon: <path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.5 5l-3 14" />,
  },
  {
    name: 'Hiring',
    note: 'A recruitment engine for every team.',
    icon: (
      <>
        <circle cx="12" cy="8.5" r="3.5" />
        <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" />
      </>
    ),
  },
  {
    name: 'Marketing',
    note: 'Distribution and demand at scale.',
    icon: (
      <>
        <circle cx="12" cy="12" r="2.5" />
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8" />
      </>
    ),
  },
  {
    name: 'Finance',
    note: 'Reporting, planning, and controls.',
    icon: <path d="M4 19h16M6 16V9M10 16V5M14 16v-6M18 16v-3" />,
  },
  {
    name: 'Leadership',
    note: 'Operators who have built before.',
    icon: <path d="M6 21V4M6 4h11l-2.5 3.5L17 11H6" />,
  },
  {
    name: 'Legal',
    note: 'Contracts, IP, and compliance.',
    icon: <path d="M12 3l7 3v5.5c0 4.5-3 8.2-7 9.5-4-1.3-7-5-7-9.5V6l7-3z" />,
  },
  {
    name: 'Technology',
    note: 'Data, AI, and tooling, inherited.',
    icon: (
      <>
        <path d="M12 3l8 4.5-8 4.5-8-4.5L12 3z" />
        <path d="M4 12l8 4.5 8-4.5M4 16.5L12 21l8-4.5" />
      </>
    ),
  },
]

const icons: Record<string, React.ReactNode> = {
  Brand: <path d="M6 21V4M6 4h11l-2.5 3.5L17 11H6" />,
  'Product roadmap': <path d="M4 18c4-1 5-5 8-6s5 1 8-4M16 8h4v4" />,
  Culture: (
    <>
      <circle cx="9" cy="9" r="3" />
      <circle cx="16" cy="10" r="2.5" />
      <path d="M3 20c0-3 2.7-5 6-5s6 2 6 5M14 19c.5-2 2-3.5 4.5-3.5S22 17 22 19" />
    </>
  ),
  Leadership: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" />
    </>
  ),
  Capital: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7.5v9M9.5 10c0-1 1.1-1.6 2.5-1.6s2.5.6 2.5 1.6-1.1 1.4-2.5 1.8-2.5.8-2.5 1.8 1.1 1.6 2.5 1.6 2.5-.6 2.5-1.6" />
    </>
  ),
  Hiring: (
    <>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" />
    </>
  ),
  Engineering: <path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.5 5l-3 14" />,
  Distribution: (
    <>
      <circle cx="12" cy="12" r="2.5" />
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8" />
    </>
  ),
  Technology: (
    <>
      <path d="M12 3l8 4.5-8 4.5-8-4.5L12 3z" />
      <path d="M4 12l8 4.5 8-4.5M4 16.5L12 21l8-4.5" />
    </>
  ),
}
const neverControl = ['Brand', 'Product roadmap', 'Culture', 'Leadership']
const alwaysSupport = ['Capital', 'Hiring', 'Engineering', 'Distribution', 'Technology']

export default function HowWeBuildPage() {
  return (
    <>
      {/* 01 - Hero */}
      <section className="pt-28 pb-12 sm:pt-32 sm:pb-16 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:pt-28 lg:pb-16">
        <div className="shell">
          <div className="grid gap-y-16 lg:grid-cols-12 lg:items-center lg:gap-x-20">
            <div className="lg:col-span-7">
              <TextReveal
                as="h1"
                trigger="mount"
                className="display max-w-[16ch] text-hero"
                lines={[
                  <>Building brands</>,
                  <>that <em className="italic text-accent">compound</em></>,
                  <>for decades.</>,
                ]}
              />
              <Reveal delay={0.15}>
                {/* Standfirst: the claim in ink, the detail in muted */}
                <p className="mt-9 max-w-[40ch] text-xl leading-[1.5] tracking-[-0.01em] text-ink sm:text-[1.375rem]">
                  Digital Next is not a fund and not an agency.{' '}
                  <span className="text-muted">
                    It is a permanent home for internet brands: a repeatable
                    operating system for founding, backing, and scaling
                    businesses meant to last.
                  </span>
                </p>
              </Reveal>
              <Reveal delay={0.25}>
                <div className="mt-9 flex flex-wrap gap-5">
                  <Button href="#build" variant="primary" arrow>
                    See how it works
                  </Button>
                  <Button href="/brands" variant="ghost" arrow>
                    Our brands
                  </Button>
                </div>
              </Reveal>
            </div>

            {/* Operating arc - animated editorial index */}
            <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.2}>
              <HeroArc />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 - Why We Exist, in two parts. The thesis sits on a dark band
          (after the white hero); the closing line follows as a serif
          pull-quote on white, which then hands over to the dark principles
          section - so the page alternates cleanly. */}
      <section
        data-nav-dark
        className="relative overflow-hidden bg-dark py-16 text-white sm:py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[48rem] max-w-[100vw] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(79,70,255,0.18),transparent)]"
        />
        <div className="shell relative">
          <div className="mx-auto flex max-w-[52rem] flex-col items-center text-center">
            <TextReveal
              as="h2"
              className="display text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[1.06] [text-wrap:balance]"
              lines={[
                <span key="a" className="text-white">Most companies optimize for exits.</span>,
                <span key="b" className="text-white">
                  We optimize for <em className="italic text-accent">endurance</em>.
                </span>,
              ]}
            />
            <Reveal delay={0.2}>
              <p className="mt-10 max-w-[44ch] text-[1.0625rem] leading-[1.7] text-white/60 sm:text-lg">
                The internet rewards patience. We hold for the long term, back
                operators who think in decades, and let each brand grow at the
                pace its market actually allows.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02b - The closing line of "Why we exist", in a white card inset
          within the shell on the continuing dark background (1rem corners,
          no shadow). Spacing above/below comes from the neighbouring dark
          bands' own padding, so it sits evenly between them. */}
      <section data-nav-dark className="bg-dark">
        <div className="shell">
          <Reveal>
            <figure className="flex flex-col items-center rounded-2xl bg-bg px-6 py-14 text-center sm:px-10 sm:py-16 lg:py-20">
              <span aria-hidden="true" className="block h-px w-12 bg-accent" />
              <blockquote className="mt-10 max-w-[28ch] font-serif text-[clamp(1.5rem,2.6vw,2.25rem)] font-light leading-[1.3] tracking-tight text-ink [text-wrap:balance]">
                &ldquo;Success is measured in{' '}
                <em className="italic text-accent">durability and cash flow</em>{' '}
                - not in the timing of an exit.&rdquo;
              </blockquote>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* 03 - Operating Principles (dark) - follows the quote card, so it
          opens on its own top padding. */}
      <section data-nav-dark className="bg-dark pb-16 pt-16 text-white sm:pb-20 sm:pt-20 lg:pb-28 lg:pt-24">
        <div className="shell">
          {/* Header: centred over the cards - label, then the statement set
              large on one line, so the band opens on a single strong idea. */}
          <div className="mx-auto flex max-w-[52rem] flex-col items-center text-center">
            <TextReveal
              as="h2"
              className="display text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[1.02] text-white [text-wrap:balance]"
              lines={[
                <>
                  Four rules that never <em className="italic text-accent">change</em>.
                </>,
              ]}
            />
          </div>

          {/* The four rules as a 2x2 of glass cards on the dark band: a
              glyph in a ring, the rule, and a line on it. Hover is the
              site's dark-band language - the card lifts, an accent rule
              draws across its top, a soft glow rises from below, the ring
              fills indigo and the title nudges right. */}
          <div className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:gap-6">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 0.1} className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-7 transition-[transform,border-color,background-color] duration-[500ms] ease-editorial hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06] sm:p-8 lg:p-10">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-28 left-1/2 h-72 w-[120%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(79,70,255,0.22),rgba(79,70,255,0.06)_55%,transparent)] opacity-0 transition-opacity duration-[600ms] ease-editorial group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-[600ms] ease-editorial group-hover:scale-x-100"
                  />
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white/80 transition-[border-color,color,background-color,box-shadow] duration-[500ms] ease-editorial group-hover:border-accent group-hover:bg-accent group-hover:text-white group-hover:shadow-[0_0_0_0.375rem_rgba(79,70,255,0.18)]">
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
                  <h3 className="relative mt-8 font-serif text-[1.75rem] font-normal leading-tight tracking-tight text-white transition-transform duration-[500ms] ease-editorial group-hover:translate-x-1 sm:text-[2rem]">
                    {p.title}
                  </h3>
                  <p className="relative mt-3 max-w-[40ch] text-[1.0625rem] leading-[1.65] text-white/55 transition-colors duration-[500ms] ease-editorial group-hover:text-white/85">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04 - How Every Company Is Built (the centerpiece) */}
      <section id="build" className="scroll-mt-24 pt-16 pb-8 sm:pt-20 sm:pb-10 lg:pt-28 lg:pb-12">
        <div className="shell">
          <Reveal>
            <h2 className="display max-w-[20ch] text-statement">
              How every brand is{' '}
              <em className="italic text-accent">built</em>.
            </h2>
          </Reveal>

          <div className="mt-12 sm:mt-14 lg:mt-16">
            <BuildTimeline />
          </div>
        </div>
      </section>

      {/* 05 - Shared Platform (dark) */}
      <section data-nav-dark className="bg-dark py-16 text-white sm:py-20 lg:py-24">
        <div className="shell">
          <div>
            {/* Header: centred over the rows - label, then the statement set
                large, so the band opens on a single strong idea. */}
            <div className="mx-auto flex max-w-[56rem] flex-col items-center text-center">
              <TextReveal
                as="h2"
                className="display text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[1.02] text-white [text-wrap:balance]"
                lines={[
                  <>Every brand inherits</>,
                  <>the strength of the <em className="italic text-accent">group</em></>,
                ]}
              />
            </div>

            {/* Capabilities as a 4x2 of equal glass cards: glyph in a ring,
                the name, a line on it. Hover is the dark-band language:
                lift, accent rule drawing across the top, a glow rising, the
                ring filling indigo. */}
            <div className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
              {platform.map((c, i) => (
                <Reveal key={c.name} delay={(i % 4) * 0.06} className="h-full">
                  <div className="group relative flex h-full min-h-[13rem] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition-[transform,border-color,background-color] duration-[500ms] ease-editorial hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06] lg:p-7">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(79,70,255,0.22),rgba(79,70,255,0.06)_55%,transparent)] opacity-0 transition-opacity duration-[600ms] ease-editorial group-hover:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-[600ms] ease-editorial group-hover:scale-x-100"
                    />
                    {/* the glyph again, large and faint, in the corner */}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#A5A1FF"
                      strokeWidth={0.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="pointer-events-none absolute -bottom-8 -right-8 h-40 w-40 opacity-[0.07] transition-opacity duration-[500ms] group-hover:opacity-[0.14]"
                      aria-hidden="true"
                    >
                      {c.icon}
                    </svg>
                    <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/85 transition-[border-color,color,background-color,box-shadow] duration-[500ms] ease-editorial group-hover:border-accent group-hover:bg-accent group-hover:text-white group-hover:shadow-[0_0_0_0.375rem_rgba(79,70,255,0.18)]">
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
                        {c.icon}
                      </svg>
                    </span>
                    <div className="relative mt-7">
                      <h3 className="font-serif text-[1.5rem] font-normal leading-tight tracking-tight text-white transition-transform duration-[500ms] ease-editorial group-hover:translate-x-1">
                        {c.name}
                      </h3>
                      <p className="mt-2 max-w-[24ch] text-[0.9375rem] leading-[1.6] text-white/55 transition-colors duration-[500ms] ease-editorial group-hover:text-white/85">
                        {c.note}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 - What We Never Control - follows the dark shared-platform
          band, so it opens on its own top padding instead of a hairline. */}
      <section className="pt-16 pb-10 sm:pt-20 sm:pb-12 lg:pt-24 lg:pb-14">
        <div className="shell">
          <div>
            {/* Header centred over the two cards. */}
            <Reveal className="flex flex-col items-center text-center">
              <h2 className="display max-w-[18ch] text-statement [text-wrap:balance]">
                Independent brands.{' '}
                <em className="italic text-accent">Shared advantage</em>.
              </h2>
            </Reveal>

            {/* The boundary as two cards: white for what each brand owns
                outright, black + indigo for what the group provides. Each
                item is a chip with its glyph; the group's chips carry a
                check. Hover lifts a chip and lights its ring. */}
            <div className="mt-12 grid gap-5 sm:mt-14 lg:mt-16 lg:grid-cols-2 lg:gap-6">
              <Reveal className="h-full">
                <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white p-7 shadow-[0_24px_60px_-34px_rgba(17,17,17,0.25)] sm:p-9 lg:p-10">
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-ink/15" />
                  <span className="font-mono text-[0.6875rem] uppercase tracking-meta text-muted">
                    We never interfere with
                  </span>
                  <h3 className="mt-4 font-serif text-[1.75rem] font-light leading-tight tracking-tight text-ink sm:text-[2rem]">
                    What every brand keeps.
                  </h3>
                  <p className="mt-3 max-w-[36ch] text-[0.9375rem] leading-relaxed text-muted">
                    Each business keeps its brand, product, and culture. Its own identity, its own call.
                  </p>
                  <ul className="mt-7 flex flex-wrap gap-2.5">
                    {neverControl.map((item) => (
                      <li
                        key={item}
                        className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-white py-2 pl-2 pr-4 transition-[transform,border-color,box-shadow] duration-[400ms] ease-editorial hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-[0_10px_24px_-14px_rgba(17,17,17,0.3)]"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F3F8] text-ink/70 transition-colors duration-[400ms] group-hover:bg-ink group-hover:text-white">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                            {icons[item]}
                          </svg>
                        </span>
                        <span className="font-serif text-[1.125rem] leading-none tracking-tight text-ink">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.12} className="h-full">
                <div className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-[linear-gradient(160deg,#1B1D33_0%,#0F1118_70%)] p-7 text-white shadow-[0_28px_70px_-28px_rgba(15,17,24,0.6)] sm:p-9 lg:p-10">
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-accent" />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(79,70,255,0.5),rgba(79,70,255,0.12)_55%,transparent)]"
                  />
                  <span className="relative font-mono text-[0.6875rem] uppercase tracking-meta text-[#A5A1FF]">
                    We always support
                  </span>
                  <h3 className="relative mt-4 font-serif text-[1.75rem] font-light leading-tight tracking-tight sm:text-[2rem]">
                    What the group provides.
                  </h3>
                  <p className="relative mt-3 max-w-[36ch] text-[0.9375rem] leading-relaxed text-white/60">
                    Support arrives only when a team asks. Never imposed, always there.
                  </p>
                  <ul className="relative mt-7 flex flex-wrap gap-2.5">
                    {alwaysSupport.map((item) => (
                      <li
                        key={item}
                        className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] py-2 pl-2 pr-4 transition-[transform,border-color,background-color] duration-[400ms] ease-editorial hover:-translate-y-0.5 hover:border-accent hover:bg-accent/15"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                            {icons[item]}
                          </svg>
                        </span>
                        <span className="font-serif text-[1.125rem] leading-none tracking-tight text-white">{item}</span>
                        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="ml-0.5 h-3.5 w-3.5 text-[#A5A1FF]" strokeWidth={1.75} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 8.5l3.5 3.5L13 4.5" />
                        </svg>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 07 - Build Cycle (dark) */}
      <section data-nav-dark className="bg-dark py-16 text-white sm:py-20 lg:py-28">
        <div className="shell">
          <div className="grid gap-y-16 lg:grid-cols-12 lg:items-center lg:gap-x-16">
            {/* Copy column: the statement on two lines, the loop itself as a
                standfirst (each link of the chain in white), then the point
                of it in muted - so the column reads as one argument rather
                than a heading stranded above a grey block. */}
            <Reveal className="lg:col-span-6 lg:flex lg:flex-col lg:justify-center">
              <h2 className="display max-w-[16ch] text-statement text-white">
                One engine,{' '}
                <br className="hidden lg:block" />
                turning <em className="italic text-accent">continuously</em>.
              </h2>
              <p className="mt-8 max-w-[34ch] text-xl leading-[1.5] tracking-[-0.01em] text-white sm:text-[1.375rem]">
                Talent builds product. Product wins customers. Customers generate
                cash flow. Cash flow is reinvested into more talent.
              </p>
              <p className="mt-5 max-w-[40ch] text-[1.0625rem] leading-[1.7] text-white/55">
                Each brand runs the same self-funding loop, and the group
                compounds it across all of them.
              </p>
            </Reveal>
            <div className="lg:col-span-6">
              <BuildCycle />
            </div>
          </div>
        </div>
      </section>

      {/* 08 - Portfolio Flywheel */}
      <section className="py-16 sm:py-20 lg:py-28">
        <div className="shell">
          <div className="grid gap-y-16 lg:grid-cols-12 lg:items-center lg:gap-x-16">
            <Reveal className="lg:col-span-5">
              <h2 className="display max-w-[16ch] text-statement">
                What one brand learns,{' '}
                <em className="italic text-accent">all of them gain</em>.
              </h2>
              <p className="mt-7 max-w-[42ch] text-lg leading-relaxed text-muted">
                A hiring engine built for one brand staffs the next. Engineering
                built once is inherited by all. Distribution earned in one market
                opens the door in another. The more brands join, the stronger
                the advantage becomes for every one of them.
              </p>
            </Reveal>
            <div className="lg:col-span-6 lg:col-start-7">
              <PortfolioFlywheel />
            </div>
          </div>
        </div>
      </section>

      {/* 09 - Closing Philosophy (dark) */}
      <section
        data-nav-dark
        className="relative overflow-hidden bg-[#0B0D12] pb-28 pt-20 text-center text-white sm:pb-32 sm:pt-24 lg:pb-40 lg:pt-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[42%] z-0 h-[27.5rem] w-[47.5rem] max-w-[92vw] -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(79,70,255,0.09), transparent 70%)',
          }}
        />
        <div className="shell relative z-10">
          <div className="mx-auto flex max-w-[56.25rem] flex-col items-center">
            <TextReveal
              as="h2"
              className="display max-w-[20ch] text-[clamp(2.9rem,6.3vw,5.75rem)] font-light leading-[1.04] tracking-tightest text-white"
              lines={[
                <>The next enduring</>,
                <>internet brands</>,
                <>
                  <em className="italic text-accent">haven&rsquo;t been built yet</em>.
                </>,
              ]}
            />
            <Reveal delay={0.15}>
              <p className="mx-auto mt-8 max-w-[44ch] text-lg leading-[1.75] text-white/60">
                If you are building one, or thinking about it, we would like to
                talk. This is the operating system we bring to every brand we own.
              </p>
            </Reveal>
            <Reveal delay={0.28}>
              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
                <Link
                  href="/brands"
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-white px-8 py-4 text-sm font-medium text-ink transition-all duration-300 ease-editorial hover:-translate-y-0.5 hover:bg-accent hover:text-white"
                >
                  Explore Brands
                  <span className="transition-transform duration-300 ease-editorial group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-xl border border-white/20 px-8 py-4 text-sm font-medium text-white transition-all duration-300 ease-editorial hover:-translate-y-0.5 hover:border-accent/70 hover:bg-white/[0.04]"
                >
                  Contact
                  <span className="text-accent transition-transform duration-300 ease-editorial group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
