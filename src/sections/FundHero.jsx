import { ArrowRight, ChevronRight } from 'lucide-react'
import { Reveal } from '../components/ui'
import {
  Container,
  Breadcrumb,
  Chip,
  Headline,
  Button,
  SmartLink,
} from '../components/kit'
import { FUND_HUB } from '../content/pages'
import { LENDING_PARTNERS } from '../content/home'
import { PARTNER_LOGOS } from '../lib/partnerLogos'
import { photo } from '../lib/photos'

// Tinted card palettes for the options row. Literal class strings so Tailwind
// can see them.
const TONES = {
  blue: { card: 'bg-blue-50/80 ring-blue-100', icon: 'text-vivid', arrow: 'text-vivid' },
  sky: { card: 'bg-sky-50/80 ring-sky-100', icon: 'text-sky-700', arrow: 'text-sky-700' },
  purple: {
    card: 'bg-violet-50/80 ring-violet-100',
    icon: 'text-violet-700',
    arrow: 'text-violet-700',
  },
  green: {
    card: 'bg-emerald-50/80 ring-emerald-100',
    icon: 'text-emerald-700',
    arrow: 'text-emerald-700',
  },
  amber: { card: 'bg-amber-50/80 ring-amber-100', icon: 'text-amber-600', arrow: 'text-amber-600' },
}

// Where each floating card sits over the photo on large screens.
const FLOAT_POS = [
  'lg:left-[-4%] lg:top-[16%] lg:-rotate-3',
  'lg:left-[-8%] lg:top-[56%] lg:-rotate-2',
  'lg:right-[-6%] lg:top-[34%] lg:rotate-2',
]

function FloatingCard({ card, className }) {
  const inner = (
    <>
      <card.icon className="h-7 w-7 text-vivid" strokeWidth={1.6} />
      <p className="mt-3 font-display text-[17px] font-bold leading-[1.15] tracking-[-0.02em] text-ink">
        {card.title}
      </p>
      <div className="mt-1.5 flex items-end justify-between gap-2">
        <p className="text-[13px] leading-[1.35] text-ink-2">{card.body}</p>
        {card.to && <ChevronRight className="h-4 w-4 shrink-0 text-vivid" />}
      </div>
    </>
  )
  const cls = `block w-[200px] rounded-2xl bg-paper/95 p-4 shadow-[0_24px_50px_-22px_rgba(15,14,26,0.4)] ring-1 ring-rule backdrop-blur ${className}`
  return card.to ? (
    <SmartLink to={card.to} className={`${cls} transition-transform hover:-translate-y-0.5`}>
      {inner}
    </SmartLink>
  ) : (
    <div className={cls}>{inner}</div>
  )
}

function OptionCard({ o }) {
  const t = TONES[o.tone]
  const inner = (
    <>
      <o.icon className={`h-8 w-8 shrink-0 ${t.icon}`} strokeWidth={1.6} />
      <div className="flex flex-1 flex-col">
        <h3 className="font-display text-[18px] font-bold tracking-[-0.02em] text-ink">
          {o.title}
        </h3>
        <p className="mt-1.5 flex-1 text-[14px] leading-[1.5] text-ink-2">{o.body}</p>
        <div className="mt-4 flex items-center justify-end">
          {o.to && (
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-lg bg-paper shadow-sm transition-transform group-hover:translate-x-1 ${t.arrow}`}
            >
              <ArrowRight className="h-4 w-4" />
            </span>
          )}
        </div>
      </div>
    </>
  )
  const cls = `group flex h-full flex-col gap-4 rounded-2xl p-5 ring-1 ${t.card}`
  return o.to ? (
    <SmartLink to={o.to} className={`${cls} transition-shadow hover:shadow-md`}>
      {inner}
    </SmartLink>
  ) : (
    <div className={cls}>{inner}</div>
  )
}

function PartnerStrip() {
  return (
    <div className="flex flex-col items-start gap-6 rounded-2xl bg-paper px-7 py-6 shadow-[0_20px_45px_-30px_rgba(15,14,26,0.35)] ring-1 ring-rule sm:flex-row sm:items-center sm:gap-10">
      <p className="font-display text-[19px] font-bold leading-[1.2] tracking-[-0.02em] text-ink sm:max-w-[14ch] sm:border-r sm:border-rule sm:pr-10">
        Our lending partners
      </p>
      <ul className="flex flex-1 flex-wrap items-center gap-x-10 gap-y-4">
        {LENDING_PARTNERS.map((p) => (
          <li key={p.id}>
            {PARTNER_LOGOS[p.id] ? (
              <img src={PARTNER_LOGOS[p.id]} alt={p.name} className="h-8 w-auto" />
            ) : (
              <span className="font-display text-[18px] font-bold text-ink">{p.name}</span>
            )}
          </li>
        ))}
      </ul>
      <SmartLink
        to="#lenders"
        className="shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold text-ink ring-1 ring-rule transition-colors hover:ring-ink"
      >
        Lender details
      </SmartLink>
    </div>
  )
}

/** Plan & Fund hero, per the team's mock: pitch left, photo with floating
    shortcuts right, then the options row and the lender strip. */
export default function FundHero() {
  const h = FUND_HUB.hero
  return (
    <section className="overflow-hidden bg-gradient-to-b from-vivid-wash/60 via-paper to-paper">
      <Container className="grid grid-cols-1 items-center gap-x-12 gap-y-14 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:pt-32 short:pt-[calc(72px+3vh)]">
        <div className="min-w-0">
          <Breadcrumb items={h.crumbs} />
          <Chip icon={h.chipIcon} className="mt-7 short:mt-4">
            {h.chip}
          </Chip>
          <Headline
            lead={h.lead}
            accent={h.accent}
            className="mt-6 text-[2.4rem] sm:text-[3.2rem] lg:text-[3.6rem] short:mt-4 short:text-[clamp(2.2rem,6.2vh,3.2rem)]"
          />
          <p className="mt-6 max-w-[48ch] text-[18px] leading-[1.6] text-ink-2 short:mt-4 short:text-[16.5px]">{h.sub}</p>

          <ul className="mt-8 short:mt-5 grid max-w-[560px] gap-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-rule">
            {h.features.map((f) => (
              <li key={f.label} className="flex items-center gap-3 sm:px-4 sm:first:pl-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-vivid-wash">
                  <f.icon className="h-5 w-5 text-vivid" strokeWidth={1.8} />
                </span>
                <span className="text-[14px] font-semibold leading-[1.3] text-ink">
                  {f.label}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-3 short:mt-6">
            {h.ctas.map((c, i) => (
              <Button key={c.label} to={c.to} variant={i === 0 ? 'primary' : 'secondary'}>
                {c.label}
              </Button>
            ))}
          </div>
          <p className="mt-5 text-[13px] text-ink-3">{h.disclaimer}</p>
        </div>

        <div className="relative mx-auto w-full min-w-0 max-w-[540px] short:max-w-[min(540px,calc(100vh-190px))]">
          <div
            aria-hidden="true"
            className="absolute inset-[-4%] rounded-[46%_54%_42%_58%/52%_40%_60%_48%] bg-vivid/10"
          />
          <img
            src={photo(h.photoKey)}
            alt={h.photoAlt}
            className="relative aspect-square w-full rounded-[44%_56%_40%_60%/50%_42%_58%_50%] object-cover"
          />
          {/* Decorative accent strokes, as in the mock. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 60 50"
            className="absolute right-[6%] top-[2%] hidden h-12 w-14 text-amber-400 lg:block"
          >
            <path d="M8 30 L16 6 M24 34 L40 14 M30 44 L54 36" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          </svg>
          {/* Floating shortcuts: overlaid on large screens, a scrolling row below
              the photo on small ones. */}
          <div className="mt-5 flex gap-3 overflow-x-auto pb-2 lg:mt-0 lg:block lg:overflow-visible lg:pb-0">
            {h.floating.map((c, i) => (
              <FloatingCard key={c.title} card={c} className={`shrink-0 lg:absolute ${FLOAT_POS[i]}`} />
            ))}
          </div>
        </div>
      </Container>

      <Container className="pb-16 pt-16 lg:pt-20">
        <div id="options" className="grid scroll-mt-24 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {FUND_HUB.options.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.04} className="h-full">
              <OptionCard o={o} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <PartnerStrip />
        </Reveal>
      </Container>
    </section>
  )
}
