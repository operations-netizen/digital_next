import { pageMetadata } from '@/lib/seo'
import Link from 'next/link'
import Reveal from '@/components/ui/Reveal'
import TextReveal from '@/components/ui/TextReveal'
import CountUp from '@/components/ui/CountUp'
import CompanyShowcaseSection from '@/components/companies/CompanyShowcaseSection'
import BrandNameWall from '@/components/companies/BrandNameWall'
import SectorMarquee from '@/components/companies/SectorMarquee'
import { companies } from '@/lib/companies'
import { impactStats } from '@/lib/site'

// "20+ years building" - read from the shared group figures so it stays in sync.
const yearsBuilding = impactStats.find((x) => x.label === 'Years building') ?? { value: 20, suffix: '+' }

export const metadata = pageMetadata({
  title: 'Brands',
  description:
    'Five independent internet businesses owned and scaled by Digital Next - one long-term ownership model, one shared operating advantage.',
  path: '/brands',
})

// Showcase copy per company (id-keyed); logos/urls/names/founded come from the
// data. `Founded <year>` is prepended to every fact list at render time (or the
// brand's `status`, if it has not launched), so it stays in sync with
// companies.ts rather than being retyped here.
// `logoMax` optically normalizes each mark to a comparable visual weight
// (~64-128px) - stacked marks run taller, horizontal wordmarks shorter.
const showcase: Record<
  string,
  {
    category: string
    description: string
    /** Labelled facts beside the logo (founded/status and website are
     *  added from the company record). */
    facts: { label: string; value: string }[]
    /** Logo height inside the brand tile - one optical size for every brand. */
    logoMax: string
  }
> = {
  'digital-web-solutions': {
    category: 'Digital Marketing & SEO',
    description:
      "Advanced digital marketing and performance strategy for agencies and enterprises - combining strategic insight, SEO, and growth-focused execution. The Group's largest and original brand, tracing back to the founding of Digital Web Solutions Pvt. Ltd. in 2006.",
    facts: [
      { label: 'Market', value: 'Agencies & enterprises' },
      { label: 'Focus', value: 'Digital marketing' },
      { label: 'Role', value: 'Original brand' },
    ],
    logoMax: 'h-20',
  },
  wytlabs: {
    category: 'Full-Service Marketing (US)',
    description:
      'A full-service marketing agency catering exclusively to eCommerce, SaaS, and healthcare brands in the United States. Specializations include SEO, email marketing automation, paid ads, and web development.',
    facts: [
      { label: 'Market', value: 'United States' },
      { label: 'Clients', value: 'eCommerce, SaaS & healthcare' },
      { label: 'Services', value: 'SEO & paid ads' },
    ],
    logoMax: 'h-9',
  },
  rankwatch: {
    category: 'SEO & Rank-Tracking SaaS',
    description:
      "A proprietary SaaS platform helping businesses and agencies track SEO performance, analyze competitors, and make data-driven marketing decisions. Introduced in 2015; the Group's flagship product and recurring-revenue business.",
    facts: [
      { label: 'Product', value: 'SEO SaaS' },
      { label: 'Role', value: 'Flagship product' },
      { label: 'Model', value: 'Recurring revenue' },
    ],
    logoMax: 'h-11',
  },
  collabx: {
    category: 'Influencer & Partnership Platform',
    description:
      'A new-age influencer and partnership management platform simplifying collaborations, campaign tracking, and performance analytics. Launched 2025; currently in a high-growth scale-up phase.',
    facts: [
      { label: 'Focus', value: 'Influencer marketing' },
      { label: 'Product', value: 'Campaign analytics' },
      { label: 'Stage', value: 'Scale-up phase' },
    ],
    logoMax: 'h-11',
  },
  smegoweb: {
    category: 'Full-Service Marketing (ANZ)',
    description:
      'A full-service marketing agency serving small and medium businesses across Australia and New Zealand, launched in 2012, with a dedicated New Zealand operation run in local partnership.',
    facts: [
      { label: 'Market', value: 'Australia & New Zealand' },
      { label: 'Clients', value: 'Small & medium businesses' },
      { label: 'NZ', value: 'Local partnership' },
    ],
    logoMax: 'h-12',
  },
}

const platform: { no: string; name: string; note: string; icon: React.ReactNode }[] = [
  {
    no: '01',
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
    no: '02',
    name: 'Engineering',
    note: 'Shared infrastructure and platforms.',
    icon: <path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.5 5l-3 14" />,
  },
  {
    no: '03',
    name: 'Hiring',
    note: 'A recruitment engine for every brand.',
    icon: (
      <>
        <circle cx="12" cy="8.5" r="3.5" />
        <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" />
      </>
    ),
  },
  {
    no: '04',
    name: 'Operations',
    note: 'Finance, legal, and operations.',
    icon: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
        <circle cx="9" cy="7" r="1.6" fill="currentColor" stroke="none" />
        <circle cx="15" cy="12" r="1.6" fill="currentColor" stroke="none" />
        <circle cx="8" cy="17" r="1.6" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    no: '05',
    name: 'Distribution',
    note: 'Demand and audience at scale.',
    icon: (
      <>
        <circle cx="12" cy="12" r="2.5" />
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8" />
      </>
    ),
  },
  {
    no: '06',
    name: 'Leadership',
    note: 'Operators who have built before.',
    icon: <path d="M6 21V4M6 4h11l-2.5 3.5L17 11H6" />,
  },
]

export default function CompaniesPage() {
  return (
    <>
      {/* 01 - Hero: statement + copy on the left; on the right the
          brands as a compact hover-reveal list (hover a name: the rest dim,
          it takes its brand colour, a preview card follows the cursor). It
          doubles as the index - each name jumps to its showcase below. */}
      <section className="pt-28 sm:pt-32 lg:flex lg:min-h-[100svh] lg:flex-col lg:pt-28">
        {/* Statement + switcher, centred in the space above the strip */}
        <div className="shell pb-16 lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:pb-14">
          <div className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-16">
            <div className="lg:col-span-6">
              <TextReveal
                as="h1"
                trigger="mount"
                className="display text-statement max-w-[15ch] [text-wrap:balance]"
                lines={[
                  <>Five brands.</>,
                  <>
                    One <em className="italic text-accent">shared ambition</em>.
                  </>,
                ]}
              />
              <Reveal delay={0.15}>
                <p className="mt-8 max-w-[34rem] text-base leading-[1.7] text-muted [text-wrap:pretty] sm:text-[1.0625rem]">
                  Digital Next brings together independent internet businesses
                  across digital marketing, AI, SaaS, collaboration, SEO,
                  and enterprise technology. Each brand
                  operates with its own identity, team, and roadmap while
                  benefiting from the strength of the group.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5 lg:col-start-8 lg:pt-1">
              <BrandNameWall />
            </div>
          </div>
        </div>

        {/* Full-bleed dark strip closing the hero: a short caption on the
            left and the disciplines the group covers gliding across on the
            right (what the brands do - their marks are already above). */}
        <div data-nav-dark className="relative overflow-hidden bg-dark text-white">
          {/* an accent edge along the top, and a soft indigo pool under the
              track so the cards sit in light rather than on flat black */}
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(79,70,255,0.9),transparent)]" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-[8%] top-1/2 h-[26rem] w-[60%] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(79,70,255,0.28),rgba(79,70,255,0.08)_55%,transparent)]"
          />
          <div className="shell relative grid items-center gap-y-6 py-8 lg:grid-cols-12 lg:gap-x-10 lg:py-9">
            <Reveal className="lg:col-span-3">
              <p className="font-serif text-xl font-light leading-tight tracking-tight text-white">
                One group. <em className="italic text-[#A5A1FF]">Many disciplines.</em>
              </p>
            </Reveal>
            <Reveal delay={0.1} className="min-w-0 lg:col-span-9 lg:border-l lg:border-white/10 lg:pl-10">
              <SectorMarquee />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 - Company showcase */}
      <section className="pt-14 sm:pt-16">

        {companies.map((c, i) => {
          const s = showcase[c.id]
          return (
            <CompanyShowcaseSection
              key={c.id}
              id={c.id}
              name={c.name}
              category={s.category}
              description={s.description}
              mission={c.mission}
              facts={[
                c.founded
                  ? { label: 'Founded', value: c.founded }
                  : { label: 'Status', value: c.status ?? 'In development' },
                ...s.facts,
              ]}
              color={c.primaryColor}
              logo={c.logo}
              logoAlt={`${c.name} logo`}
              logoWidth={c.logoWidth}
              logoHeight={c.logoHeight}
              logoMax={s.logoMax}
              href={c.url}
              reverse={i % 2 === 1}
              fallback={
                <span className="font-serif text-[2rem] leading-none tracking-tight text-ink sm:text-[2.5rem]">
                  {c.name}
                </span>
              }
            />
          )
        })}
      </section>

      {/* 03 - Shared platform (dark) */}
      <section data-nav-dark className="bg-dark py-16 text-white sm:py-20 lg:py-24">
        <div className="shell">
          {/* Header split like the homepage Portfolio header: statement left,
              supporting copy right, bottom-aligned to the headline. */}
          <div className="grid gap-y-7 lg:grid-cols-12 lg:items-end lg:gap-x-16">
            <Reveal className="lg:col-span-7">
              <h2 className="display max-w-[16ch] text-statement text-white">
                Different brands.
                <br />
                <em className="italic text-accent">One operating advantage</em>.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8 lg:pb-2">
              <p className="max-w-[30rem] text-lg leading-relaxed text-white/55 [text-wrap:pretty]">
                Each brand operates independently while gaining access to the
                shared capabilities that help internet businesses compound over
                time.
              </p>
            </Reveal>
          </div>

          {/* Capabilities as open rows - no cells or boxes: a glyph in a thin
              ring beside the capability and a line on it, three across with
              air between. Hover lights the ring and the icon in the accent
              and nudges the title; decorative only - these aren't links. */}
          <div className="mt-12 grid gap-x-12 gap-y-10 sm:mt-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-16 lg:gap-y-14">
            {platform.map((p, i) => (
              <Reveal key={p.no} delay={(i % 3) * 0.08}>
                {/* Hover: the row lifts on a soft tinted panel with an accent
                    glow spilling past it and an accent rule drawing across
                    its top; the ring fills indigo with the icon in white and
                    turns a touch, the title nudges right, the line brightens. */}
                <div className="group relative -mx-5 flex items-start gap-5 rounded-xl px-5 py-5 transition-transform duration-[500ms] ease-editorial hover:-translate-y-1">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-6 -inset-y-8 bg-[radial-gradient(closest-side,rgba(79,70,255,0.22),rgba(79,70,255,0.06)_55%,transparent)] opacity-0 transition-opacity duration-[600ms] ease-editorial group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-xl bg-white/[0.04] opacity-0 transition-opacity duration-[500ms] ease-editorial group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-5 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-[500ms] ease-editorial group-hover:scale-x-100"
                  />
                  <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/80 transition-[border-color,color,background-color,box-shadow,transform] duration-[500ms] ease-editorial group-hover:-rotate-6 group-hover:border-accent group-hover:bg-accent group-hover:text-white group-hover:shadow-[0_0_0_0.375rem_rgba(79,70,255,0.18),0_12px_30px_-10px_rgba(79,70,255,0.7)]">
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
                  <div className="relative min-w-0 pt-1">
                    <h3 className="font-serif text-[1.5rem] font-normal leading-tight tracking-tight text-white transition-transform duration-[500ms] ease-editorial group-hover:translate-x-1">
                      {p.name}
                    </h3>
                    <p className="mt-2 max-w-[28ch] text-[0.9375rem] leading-[1.65] text-white/50 transition-colors duration-[500ms] ease-editorial group-hover:text-white/85">
                      {p.note}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04 - Portfolio philosophy (bridge). Follows the dark platform band,
          so no hairline of its own. The statement sits centred against the
          figure + three-row column on the right. */}
      <section className="pb-20 pt-16 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
        <div className="shell">
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <TextReveal
                as="h2"
                className="display text-statement"
                lines={[
                  <>We do not assemble brands for a quick win.</>,
                  <>
                    We build a group{' '}
                    <em className="italic text-accent">designed to compound</em>.
                  </>,
                ]}
              />
            </div>
            <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.15}>
              <div className="flex items-end gap-5 border-b border-line pb-6">
                <span className="font-serif text-[clamp(3rem,5vw,4.5rem)] font-light leading-[0.8] tracking-tightest text-ink tabular-nums">
                  <CountUp value={yearsBuilding.value} suffix={yearsBuilding.suffix} />
                </span>
                <span className="pb-1 font-mono text-[0.6875rem] uppercase leading-[1.7] tracking-meta text-muted">
                  Years building
                  <br />
                  for the long term
                </span>
              </div>
              {/* The model in three lines, as rows rather than a grey
                  paragraph: what each brand keeps, what the group shares,
                  and the horizon. Hover lights the row's point. */}
              <ul className="mt-2">
                {[
                  { title: 'Independent brands', note: 'Every business keeps its identity and its own team.' },
                  { title: 'Shared expertise', note: 'Capital, talent, and technology move across the group.' },
                  { title: 'Patient building', note: 'Decades, not quarters. Ownership, not financial engineering.' },
                ].map((row) => (
                  <li key={row.title} className="group flex gap-4 border-b border-line py-5 last:border-b-0">
                    <span
                      aria-hidden="true"
                      className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/50 transition-[background-color,box-shadow] duration-[400ms] ease-editorial group-hover:bg-accent group-hover:shadow-[0_0_0_0.25rem_rgba(79,70,255,0.15)]"
                    />
                    <span>
                      <span className="block font-serif text-xl leading-tight tracking-tight text-ink transition-transform duration-[400ms] ease-editorial group-hover:translate-x-0.5">
                        {row.title}
                      </span>
                      <span className="mt-1.5 block text-[0.9375rem] leading-[1.6] text-muted">{row.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 05 - Final CTA (dark) */}
      <section
        data-nav-dark
        className="relative overflow-hidden bg-[#0B0D12] pb-20 pt-20 text-center text-white sm:pb-24 sm:pt-24 lg:pb-28 lg:pt-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[40%] z-0 h-[27.5rem] w-[47.5rem] max-w-[92vw] -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(79,70,255,0.09), transparent 70%)',
          }}
        />
        <div className="shell relative z-10">
          <div className="mx-auto flex max-w-[55rem] flex-col items-center">
            <TextReveal
              as="h2"
              className="display max-w-[20ch] text-[clamp(2.75rem,6vw,5.5rem)] font-light leading-[1.04] tracking-tightest text-white"
              lines={[
                <>The next enduring brand</>,
                <>
                  may already be{' '}
                  <em className="italic text-accent">taking shape</em>.
                </>,
              ]}
            />
            <Reveal delay={0.15}>
              <p className="mx-auto mt-7 max-w-[35rem] text-lg leading-relaxed text-white/60">
                Whether you are building, operating, or considering the future of
                an internet business, we are always open to thoughtful
                conversations.
              </p>
            </Reveal>
            <Reveal delay={0.28}>
              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-white px-8 py-4 text-sm font-medium text-ink transition-all duration-300 ease-editorial hover:-translate-y-0.5 hover:bg-accent hover:text-white hover:shadow-[0_14px_34px_-12px_rgba(79,70,255,0.55)]"
                >
                  Start a Conversation
                  <span className="transition-transform duration-300 ease-editorial group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2.5 rounded-xl border border-white/20 px-8 py-4 text-sm font-medium text-white transition-all duration-300 ease-editorial hover:-translate-y-0.5 hover:border-accent/70 hover:bg-white/[0.04]"
                >
                  About Digital Next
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
