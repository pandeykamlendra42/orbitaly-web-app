import { Link } from 'react-router-dom'
import { ArrowRight, Award } from 'lucide-react'
import { Reveal } from '../components/ui'
import { ABOUT_HERO, WHY, WHAT_WE_DO, TEAM, VALUES } from '../content/about'
import {
  LEGAL_ENTITY,
  REGISTERED_ADDRESS,
  CIN,
  CONTACT_EMAIL,
  CONTACT_MAILTO,
} from '../content/site'

// Team photos are optional at build time: drop `<photo>.jpg|png|webp` into
// src/assets/team/ and the card picks it up; until then it shows initials.
const PHOTOS = Object.fromEntries(
  Object.entries(
    import.meta.glob('../assets/team/*.{jpg,jpeg,png,webp}', {
      eager: true,
      import: 'default',
    }),
  ).map(([path, url]) => [path.split('/').pop().replace(/\.[^.]+$/, ''), url]),
)

const initials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

function Eyebrow({ children }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand">{children}</p>
  )
}

function H2({ children, className = '' }) {
  return (
    <h2
      className={`font-display text-[2rem] font-bold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.4rem] ${className}`}
    >
      {children}
    </h2>
  )
}

function TeamCard({ m }) {
  const src = PHOTOS[m.photo]
  return (
    // Subgrid: photo, name/role and "Previously" each sit on a row shared by
    // every card in the same grid row, so the rules line up without reserving
    // height for the longest name.
    <div className="row-span-3 grid grid-rows-subgrid justify-items-center gap-y-0 bg-paper px-4 py-5 text-center ring-1 ring-rule sm:p-6">
      <div className="h-20 w-20 overflow-hidden rounded-full ring-2 ring-brand-bright/60 ring-offset-4 ring-offset-paper sm:h-24 sm:w-24">
        {src ? (
          <img
            src={src}
            alt={m.name}
            loading="lazy"
            className="h-full w-full object-cover"
            style={{ objectPosition: m.photoPosition ?? 'center' }}
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center bg-brand-wash font-display text-[24px] font-bold text-brand"
          >
            {initials(m.name)}
          </div>
        )}
      </div>
      <div className="pb-4 pt-4 sm:pt-5">
        <h3 className="font-display text-[15.5px] font-bold leading-[1.25] tracking-[-0.02em] text-ink sm:text-[18px]">
          {m.name}
        </h3>
        <p className="mt-1.5 text-[12.5px] font-semibold leading-[1.35] text-brand sm:text-[14px]">
          {m.role}
        </p>
      </div>
      <div className="w-full border-t border-rule pt-4">
        <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-3 sm:text-[10px]">
          Previously
        </p>
        <p className="mt-1.5 text-[12px] leading-[1.55] text-ink-2 sm:text-[13px]">
          {m.previously.join(' · ')}
        </p>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <main className="bg-paper">
      <div className="mx-auto max-w-[1240px] px-6 pb-28 pt-32 lg:px-10 lg:pt-40">
        {/* 1 · Hero */}
        <Reveal>
          <div className="max-w-[60ch]">
            <Eyebrow>{ABOUT_HERO.eyebrow}</Eyebrow>
            <h1 className="mt-6 font-display text-[2.4rem] font-bold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[3.1rem]">
              {ABOUT_HERO.headline}{' '}
              <span className="text-brand">{ABOUT_HERO.headlineAccent}</span>
            </h1>
            <p className="mt-7 text-[17px] leading-[1.7] text-ink-2">{ABOUT_HERO.body}</p>
          </div>
        </Reveal>

        {/* 2 · Why we exist */}
        <section className="mt-24">
          <Reveal>
            <H2>{WHY.title}</H2>
          </Reveal>
          <dl className="mt-10 border-t border-ink">
            {WHY.points.map((p, i) => (
              <Reveal key={p.term} delay={i * 0.04}>
                <div className="grid grid-cols-1 gap-x-12 gap-y-3 border-b border-rule py-8 lg:grid-cols-[26ch_1fr]">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-brand">
                    {p.term}
                  </dt>
                  <dd className="max-w-[66ch] text-[16px] leading-[1.75] text-ink-2">
                    {p.detail}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </section>

        {/* 3 · What we do */}
        <section className="mt-24">
          <Reveal>
            <H2>{WHAT_WE_DO.title}</H2>
          </Reveal>
          <div className="mt-10 grid gap-px bg-rule ring-1 ring-rule sm:grid-cols-2 lg:grid-cols-4">
            {WHAT_WE_DO.pillars.map((p, i) => (
              <Reveal key={p.tag} delay={i * 0.04} className="bg-paper">
                <a href={p.href} className="group flex h-full flex-col p-7">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand">
                    {p.tag}
                  </span>
                  <span className="mt-4 text-[16px] leading-[1.6] text-ink">{p.body}</span>
                  <ArrowRight className="mt-6 h-4 w-4 text-brand transition-transform group-hover:translate-x-1" />
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mt-6 max-w-[70ch] text-[14px] leading-[1.7] text-ink-2">
              {WHAT_WE_DO.note}
            </p>
          </Reveal>
        </section>

        {/* 4 · Team */}
        <section id="team" className="mt-24 scroll-mt-28">
          <Reveal>
            <div className="max-w-[60ch]">
              <H2>{TEAM.title}</H2>
              <p className="mt-5 text-[16.5px] leading-[1.65] text-ink-2">{TEAM.lede}</p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-8 flex flex-col gap-5 bg-gradient-to-r from-vivid to-[#061a5c] p-6 sm:flex-row sm:items-center sm:gap-7 sm:px-9 sm:py-8">
              <span
                aria-hidden="true"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#7fd8fb] ring-1 ring-white/20"
              >
                <Award className="h-7 w-7" strokeWidth={1.6} />
              </span>
              <p className="text-pretty font-display text-[19px] font-semibold leading-[1.4] tracking-[-0.015em] text-white sm:text-[23px]">
                {TEAM.proof.map((part) =>
                  part.mark ? (
                    <span key={part.text} className="text-[#7fd8fb]">
                      {part.text}
                    </span>
                  ) : (
                    part.text
                  ),
                )}
              </p>
            </div>
          </Reveal>
          {/* Two-up on phones and tablets; from lg, as many equal columns as
              there are people (up to ~5 at this width), so no empty slots. */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
            {TEAM.members.map((m, i) => (
              <Reveal
                key={m.name}
                delay={i * 0.05}
                className="row-span-3 grid grid-rows-subgrid gap-y-0"
              >
                <TeamCard m={m} />
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mt-8 max-w-[70ch] text-[15px] leading-[1.7] text-ink-2">
              {TEAM.closing}
            </p>
          </Reveal>
        </section>

        {/* 5 · Values */}
        <section className="mt-24">
          <Reveal>
            <H2>{VALUES.title}</H2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {VALUES.items.map((v, i) => (
              <Reveal key={v.term} delay={i * 0.04}>
                <div className="h-full bg-paper-2 p-7 ring-1 ring-rule">
                  <h3 className="font-display text-[19px] font-bold tracking-[-0.02em] text-ink">
                    {v.term}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-ink-2">{v.detail}</p>
                  {v.link && (
                    <Link
                      to={v.link.to}
                      className="group mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-brand"
                    >
                      {v.link.label}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 6 · Company & contact */}
        <Reveal>
          <section className="mt-24 bg-paper-2 p-8 ring-1 ring-rule lg:p-10">
            <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <Eyebrow>Company</Eyebrow>
                <p className="mt-4 font-display text-[21px] font-bold tracking-[-0.025em] text-ink">
                  {LEGAL_ENTITY}
                </p>
                {(CIN || REGISTERED_ADDRESS) && (
                  <p className="mt-3 font-mono text-[12px] leading-[1.8] text-ink-2">
                    {CIN && (
                      <>
                        CIN: {CIN}
                        <br />
                      </>
                    )}
                    {REGISTERED_ADDRESS}
                  </p>
                )}
              </div>
              <div>
                <Eyebrow>Get in touch</Eyebrow>
                {CONTACT_EMAIL && (
                  <a
                    href={CONTACT_MAILTO}
                    className="mt-4 block text-[16px] text-ink underline underline-offset-4 hover:text-brand"
                  >
                    {CONTACT_EMAIL}
                  </a>
                )}
                <a
                  href="/#contact"
                  className="group mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-brand"
                >
                  Partner with us
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </main>
  )
}
