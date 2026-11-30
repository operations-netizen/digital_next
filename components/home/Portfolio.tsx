import { withBase } from '@/lib/asset'
import { companies, type Company } from '@/lib/companies'
import { span2 } from '@/components/ui/gridSpan'
import Reveal from '@/components/ui/Reveal'
import TextReveal from '@/components/ui/TextReveal'

/**
 * Signature portfolio showcase. The brands in a 2-column editorial grid,
 * rendered entirely from the shared `companies` array. Each card is a
 * single semantic link to the company's site (opens in a new tab). Hover:
 * the card lifts and turns black, the type goes white, a thin accent line
 * draws across the top, and the brand's mark rises behind the copy as a
 * large faint watermark.
 */
export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="scroll-mt-24 pb-16 pt-12 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      <div className="shell">
        {/* Symmetric header (the grammar used on /about and /how-we-build):
            the statement on the left, a dark statement card on the right,
            centred against it. */}
        <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12 lg:items-center lg:gap-x-16">
          <div className="lg:col-span-7">
            <TextReveal
              as="h2"
              className="display text-statement max-w-[15ch] [text-wrap:balance]"
              lines={[
                <>Five brands.</>,
                <>
                  <em className="italic text-accent">One shared ecosystem.</em>
                </>,
              ]}
            />
          </div>

          <Reveal delay={0.12} className="lg:col-span-5 lg:col-start-8">
            {/* Statement card: the black + indigo ground used on the brand
                cards, the standfirst in white, and the three things every
                brand draws on from the group listed beneath a hairline. */}
            <div className="relative overflow-hidden rounded-2xl bg-[linear-gradient(160deg,#1B1D33_0%,#0F1118_70%)] p-7 text-white shadow-[0_28px_70px_-28px_rgba(15,17,24,0.6)] sm:p-8">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-16 h-52 w-52 rounded-full bg-[radial-gradient(closest-side,rgba(79,70,255,0.5),rgba(79,70,255,0.12)_55%,transparent)]"
              />
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-accent" />
              <p className="relative text-lg leading-[1.5] tracking-[-0.01em] text-white [text-wrap:pretty] sm:text-xl">
                Five independent brands across AI, SaaS, SEO, and digital
                services.{' '}
                <span className="text-white/60">
                  Each runs on its own, backed by the group.
                </span>
              </p>
              <ul className="relative mt-6 grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
                {['Shared expertise', 'Technology', 'Long-term support'].map((item) => (
                  <li key={item} className="flex items-start gap-2 font-mono text-[0.625rem] uppercase leading-[1.6] tracking-meta text-white/70">
                    <span aria-hidden="true" className="mt-[0.4rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#A5A1FF]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* ↓ 48px - thin divider ↓ 64px */}
        <Reveal delay={0.26}>
          <div className="mt-12 h-px w-full bg-line" />
        </Reveal>

        {/* Cards: 1 col mobile, 2 cols tablet + desktop (an odd last card sits centred at the same width).
            min-w-0 on each item: grid items default to min-width:auto, which
            lets a long brand name size the track wider than the viewport. */}
        <div className="mt-12 grid items-stretch gap-x-5 gap-y-3 sm:grid-cols-2 lg:gap-x-6 lg:gap-y-4">
          {companies.map((company, i) => (
            <Reveal key={company.id} delay={i * 0.08} className={`h-full min-w-0 ${span2(i, companies.length)}`}>
              <CompanyCard company={company} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function CompanyCard({ company }: { company: Company }) {
  return (
    <a
      href={company.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${company.name} - ${company.category}. Explore brand website (opens in a new tab).`}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-line/60 bg-white p-7 shadow-[0_2px_8px_-4px_rgba(17,17,17,0.05)] outline-none transition-[transform,box-shadow,background-color,border-color] duration-[400ms] ease-editorial hover:-translate-y-1.5 hover:border-dark hover:bg-dark hover:shadow-[0_28px_64px_-28px_rgba(15,17,24,0.45)] focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-4 focus-visible:ring-offset-bg sm:p-8"
    >
      {/* Hover ground: not flat black but a blend - the dark tone running
          into a deep indigo at the bottom-right, with a soft accent glow
          pooling in that corner under the watermark. Fades in with the
          card's own background change. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,#0F1118_0%,#14162A_55%,#1F2050_100%)] opacity-0 transition-opacity duration-[500ms] ease-editorial group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[30%] -right-[15%] h-[120%] w-[70%] bg-[radial-gradient(closest-side,rgba(79,70,255,0.38),rgba(79,70,255,0.12)_55%,transparent)] opacity-0 transition-opacity duration-[600ms] ease-editorial group-hover:opacity-100"
      />

      {/* Hover: the brand's mark rises behind the copy as a large, faint
          white watermark (anchored bottom-right, clipped by the card).
          Brands without a logo file get their name in the display serif
          instead. */}
      <span
        aria-hidden="true"
        className={[
          'pointer-events-none absolute flex translate-y-4 scale-95 items-end justify-end opacity-0 transition-[opacity,transform] duration-[600ms] ease-editorial group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100',
          // A square mark sits inside the corner; a wide wordmark is set
          // much larger so it runs off the card's right edge and reads as
          // a big typographic watermark rather than a strip of small text.
          company.id === 'digital-web-solutions'
            ? '-bottom-5 -right-3 h-[62%] w-[58%]'
            : '-bottom-2 -right-[8%] h-[48%] w-[88%]',
        ].join(' ')}
      >
        {company.logo ? (
          <img
            src={withBase(company.logo)}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            width={company.logoWidth}
            height={company.logoHeight}
            className={[
              'h-full w-full object-contain object-right-bottom opacity-[0.11]',
              // RankWatch's arrow is a white glyph on a green disc; a flat
              // white fill would swallow it, so it gets the grey-tone
              // inversion (glyph goes dark and reads as a cut-out).
              company.id === 'rankwatch'
                ? '[filter:grayscale(1)_invert(1)_brightness(1.6)]'
                : '[filter:brightness(0)_invert(1)]',
            ].join(' ')}
          />
        ) : (
          <span className="whitespace-nowrap font-serif text-[5rem] font-light leading-none tracking-tightest text-white/[0.11]">
            {company.name}
          </span>
        )}
      </span>

      {/* Thin accent line, animates left -> right along the top edge */}
      <span
        aria-hidden="true"
        className="absolute left-7 right-7 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-[400ms] ease-editorial group-hover:scale-x-100 sm:left-8 sm:right-8"
      />

      {/* Header - name + category on the left, logo on the right */}
      <div className="relative flex items-start justify-between gap-5">
        <div className="min-w-0">
          <h3 className="font-serif text-2xl font-normal leading-tight tracking-tight text-ink/85 transition-[color,transform] duration-[400ms] ease-editorial group-hover:translate-x-0.5 group-hover:text-white">
            {company.name}
          </h3>
          <span className="mt-1.5 block font-mono text-[0.6875rem] uppercase tracking-meta text-muted transition-colors duration-[400ms] ease-editorial group-hover:text-white/55">
            {company.category}
          </span>
        </div>

        <div className="flex shrink-0 items-start pt-0.5">
          {company.logo ? (
            <img
              src={withBase(company.logo)}
              alt={`${company.name} logo`}
              loading="lazy"
              decoding="async"
              width={company.logoWidth}
              height={company.logoHeight}
              className={[
                'w-auto origin-right object-contain object-right transition-[transform,filter] duration-[400ms] ease-editorial group-hover:scale-[1.03]',
                company.id === 'rankwatch'
                  ? 'group-hover:[filter:grayscale(1)_invert(1)_brightness(1.6)]'
                  : 'group-hover:[filter:brightness(0)_invert(1)]',
                // Per-logo sizing - square marks (DWS) and wordmarks need
                // different heights. The narrow-screen caps keep the logo
                // from crowding the brand name out of the card.
                company.id === 'digital-web-solutions'
                  ? 'max-h-16 max-w-[6rem] xs:max-h-20 xs:max-w-[8.75rem]'
                  : company.id === 'rankwatch'
                    ? 'max-h-12 max-w-[9.375rem] xs:max-h-14 xs:max-w-[13.75rem]'
                    : 'max-h-6 max-w-[6.5rem] xs:max-h-7 xs:max-w-[8.75rem]',
              ].join(' ')}
            />
          ) : (
            <span className="origin-right font-serif text-[1.4rem] font-normal leading-none tracking-tight text-ink transition-[transform,color] duration-[400ms] ease-editorial group-hover:scale-[1.03] group-hover:text-white">
              {company.name}
            </span>
          )}
        </div>
      </div>

      {/* Description - concise, max 2 lines */}
      <p className="relative mt-5 line-clamp-2 max-w-[40ch] text-[0.9375rem] leading-relaxed text-muted transition-colors duration-[400ms] ease-editorial group-hover:text-white/70">
        {company.description}
      </p>

      {/* Footer - CTA */}
      <div className="relative mt-auto pt-6">
        <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-ink/50 transition-colors duration-[400ms] ease-editorial group-hover:text-white">
          <span className="relative">
            Explore Brand
            <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-[400ms] ease-editorial group-hover:scale-x-100" />
          </span>
          <span className="text-accent transition-transform duration-[400ms] ease-editorial group-hover:translate-x-[0.375rem] group-hover:text-[#A5A1FF]">
            &rarr;
          </span>
        </span>
      </div>
    </a>
  )
}
