/**
 * Building blocks for the product pages (Learn, Earn, Grow, Plan & Fund,
 * loans, Experts, Institutions). Rounded, photo-led and brighter than the
 * editorial sections on the homepage — this is the "shop window" register the
 * team's mocks set. Every page is assembled from these plus its content file,
 * so a new page is mostly data.
 */
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { Reveal } from './ui'
import { photo } from '../lib/photos'
import EnquiryForm from './EnquiryForm'
import { LEADS_ENABLED } from '../lib/leads'
import { CONTACT_MAILTO, APP_URL } from '../content/site'

export const Container = ({ children, className = '' }) => (
  <div className={`mx-auto max-w-[1240px] px-6 lg:px-10 ${className}`}>{children}</div>
)

// Internal paths go through the router; anchors and mailto stay plain links.
export function SmartLink({ to, children, ...rest }) {
  if (to?.startsWith('/') && !to.startsWith('//')) {
    return (
      <Link to={to} {...rest}>
        {children}
      </Link>
    )
  }
  return (
    <a href={to} {...rest}>
      {children}
    </a>
  )
}

export function Button({ to, children, variant = 'primary', className = '', arrow = true }) {
  const styles = {
    primary: 'bg-vivid text-white hover:bg-vivid-deep shadow-[0_10px_24px_-12px_rgba(29,67,216,0.7)]',
    secondary: 'border border-rule bg-paper text-ink hover:border-ink',
  }
  return (
    <SmartLink
      to={to}
      className={`group inline-flex w-full items-center justify-center gap-2.5 rounded-lg px-6 py-3.5 text-[15px] font-semibold transition-colors sm:w-auto ${styles[variant]} ${className}`}
    >
      {children}
      {arrow && variant === 'primary' && (
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      )}
    </SmartLink>
  )
}

export function Chip({ icon: Icon, children, className = '' }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-vivid-wash px-3.5 py-1.5 text-[13px] font-bold uppercase tracking-[0.04em] text-ink ${className}`}
    >
      {Icon && <Icon className="h-4 w-4 text-vivid" strokeWidth={2} />}
      {children}
    </span>
  )
}

export function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[14px]">
      {items.map((it, i) => (
        <span key={it.label} className="flex items-center gap-1.5">
          {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-ink-3" aria-hidden="true" />}
          {it.to ? (
            <Link to={it.to} className="text-ink-2 hover:text-vivid">
              {it.label}
            </Link>
          ) : (
            <span aria-current="page" className="font-semibold text-vivid">
              {it.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  )
}

export function Headline({ as: Tag = 'h1', lead, accent, className = '' }) {
  return (
    <Tag
      className={`font-display font-bold leading-[1.04] tracking-[-0.035em] text-ink ${className}`}
    >
      {lead} {accent && <span className="text-vivid">{accent}</span>}
    </Tag>
  )
}

/**
 * The hero every product page opens with: breadcrumb, chip, two-tone headline,
 * a short line, three reassurance points, CTAs and a disclaimer on the left;
 * a photo in a soft blob with an optional floating card on the right.
 */
export function PageHero({
  crumbs,
  chip,
  chipIcon,
  lead,
  accent,
  sub,
  features = [],
  ctas = [],
  disclaimer,
  photoKey,
  photoAlt = '',
  card,
}) {
  return (
    <section className="overflow-hidden bg-gradient-to-b from-vivid-wash/60 to-paper">
      <Container className="grid items-center gap-x-14 gap-y-12 pb-20 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24 lg:pt-32 short:pb-12 short:pt-[calc(72px+3vh)]">
        <div>
          {crumbs && <Breadcrumb items={crumbs} />}
          <div className="mt-7 short:mt-4">
            <Chip icon={chipIcon}>{chip}</Chip>
          </div>
          <Headline
            lead={lead}
            accent={accent}
            className="mt-6 max-w-[16ch] text-[2.4rem] sm:text-[3.2rem] lg:text-[3.5rem] short:mt-4 short:text-[clamp(2.2rem,6.2vh,3.2rem)]"
          />
          <p className="mt-6 max-w-[46ch] text-[18px] leading-[1.6] text-ink-2 short:mt-4 short:text-[16.5px]">{sub}</p>

          {features.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-4 short:mt-5">
              {features.map((f) => (
                <li key={f.label} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-vivid-wash">
                    <f.icon className="h-5 w-5 text-vivid" strokeWidth={1.8} />
                  </span>
                  <span className="max-w-[12ch] text-[14px] font-semibold leading-[1.3] text-ink">
                    {f.label}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {ctas.length > 0 && (
            <div className="mt-9 flex flex-wrap gap-3 short:mt-6">
              {ctas.map((c, i) => (
                <Button key={c.label} to={c.to} variant={i === 0 ? 'primary' : 'secondary'}>
                  {c.label}
                </Button>
              ))}
            </div>
          )}

          {disclaimer && <p className="mt-5 text-[13px] text-ink-3">{disclaimer}</p>}
        </div>

        <div className="relative mx-auto w-full max-w-[520px] short:max-w-[min(520px,calc(100vh-200px))]">
          <div
            aria-hidden="true"
            className="absolute inset-[6%] -rotate-6 rounded-[42%_58%_55%_45%/48%_42%_58%_52%] bg-vivid/10"
          />
          <img
            src={photo(photoKey)}
            alt={photoAlt}
            className="relative aspect-square w-full rounded-[38%_62%_46%_54%/52%_44%_56%_48%] object-cover shadow-[0_40px_80px_-40px_rgba(15,14,26,0.45)]"
          />
          {card && (
            <div className="absolute -bottom-6 left-2 w-[220px] rounded-2xl bg-paper p-5 shadow-[0_24px_50px_-20px_rgba(15,14,26,0.35)] ring-1 ring-rule sm:-left-6 lg:bottom-auto lg:left-auto lg:-right-4 lg:top-8 lg:rotate-[-4deg]">
              <p className="font-display text-[17px] font-bold leading-[1.2] tracking-[-0.02em] text-ink">
                {card.title}
              </p>
              <ul className="mt-3 divide-y divide-rule">
                {card.items.map((it) => (
                  <li key={it.label} className="flex items-center gap-3 py-2.5">
                    <it.icon className="h-4.5 w-4.5 shrink-0 text-vivid" strokeWidth={1.8} />
                    <span className="text-[13px] font-medium text-ink-2">{it.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}

export function SectionTitle({ lead, accent, sub, center = false, className = '' }) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-[46ch] ${className}`}>
      <Headline
        as="h2"
        lead={lead}
        accent={accent}
        className="text-[1.9rem] sm:text-[2.4rem]"
      />
      {sub && <p className="mt-4 text-[16.5px] leading-[1.6] text-ink-2">{sub}</p>}
    </div>
  )
}

/** "One loan, many possibilities." — a title plus a row of icon tiles. */
export function IconStrip({ lead, accent, items }) {
  return (
    <Container className="py-6">
      <Reveal>
        <div className="grid items-center gap-6 rounded-2xl bg-vivid-wash/70 p-6 ring-1 ring-vivid/10 lg:grid-cols-[auto_1fr] lg:gap-10 lg:p-8">
          <Headline
            as="h2"
            lead={lead}
            accent={accent}
            className="max-w-[14ch] text-[1.5rem] leading-[1.15] sm:text-[1.75rem]"
          />
          <ul className="grid grid-cols-2 gap-y-2 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-vivid/15 lg:border-l lg:border-vivid/15">
            {items.map((it) => (
              <li
                key={it.label}
                className="flex flex-col items-center gap-2.5 px-3 py-4 text-center"
              >
                <it.icon className="h-7 w-7 text-vivid" strokeWidth={1.6} />
                <span className="text-[14px] font-medium leading-[1.3] text-ink">{it.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Container>
  )
}

/** Numbered process, optionally beside a phone mock listing the same steps. */
export function Steps({ id, lead, accent, steps, note, phoneTitle }) {
  return (
    <section id={id} className="scroll-mt-24 py-20 lg:py-24">
      <Container
        className={`grid items-center gap-14 ${phoneTitle ? 'lg:grid-cols-[0.8fr_1.2fr]' : ''}`}
      >
        {phoneTitle && (
          <Reveal className="order-2 lg:order-1">
            <div className="relative mx-auto w-full max-w-[300px]">
              <div
                aria-hidden="true"
                className="absolute -inset-8 rounded-[45%_55%_50%_50%/50%_45%_55%_50%] bg-vivid/10"
              />
              <div className="relative rotate-[-5deg] rounded-[2.2rem] border-[7px] border-ink bg-paper p-5 shadow-[0_30px_60px_-30px_rgba(15,14,26,0.5)]">
                <p className="text-center font-display text-[15px] font-bold text-ink">Orbitaly</p>
                <p className="mt-4 font-display text-[18px] font-bold tracking-[-0.02em] text-ink">
                  {phoneTitle}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {steps.map((s) => (
                    <li
                      key={s.title}
                      className="flex items-center gap-3 rounded-xl bg-vivid-wash/70 px-3.5 py-3"
                    >
                      <s.icon className="h-4.5 w-4.5 shrink-0 text-vivid" strokeWidth={1.8} />
                      <span className="text-[13px] font-semibold text-ink">{s.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        )}

        <div className="order-1 lg:order-2">
          <Reveal>
            <SectionTitle lead={lead} accent={accent} />
          </Reveal>
          <ol className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <li className="flex flex-col items-start">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-vivid font-display text-[13px] font-bold text-white">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <s.icon className="mt-5 h-8 w-8 text-vivid" strokeWidth={1.5} />
                  <p className="mt-3 font-display text-[16px] font-bold leading-[1.25] tracking-[-0.01em] text-ink">
                    {s.title}
                  </p>
                  {s.body && (
                    <p className="mt-2 text-[14px] leading-[1.55] text-ink-2">{s.body}</p>
                  )}
                </li>
              </Reveal>
            ))}
          </ol>
          {note && <p className="mt-10 text-[14px] text-ink-2">{note}</p>}
        </div>
      </Container>
    </section>
  )
}

/** Three reassurance points in a band. */
export function AssuranceBar({ items }) {
  return (
    <Container className="py-6">
      <Reveal>
        <ul className="grid gap-px overflow-hidden rounded-2xl bg-vivid/10 ring-1 ring-vivid/10 md:grid-cols-3">
          {items.map((it) => (
            <li key={it.label} className="flex items-center gap-4 bg-vivid-wash/70 px-7 py-6">
              <it.icon className="h-8 w-8 shrink-0 text-vivid" strokeWidth={1.5} />
              <span className="font-display text-[16px] font-bold leading-[1.25] text-ink">
                {it.label}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Container>
  )
}

/** Card grid: icon, title, body, optional link. */
export function FeatureCards({ lead, accent, sub, items, columns = 4, id }) {
  const cols = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-2 lg:grid-cols-4' }
  return (
    <section id={id} className="scroll-mt-24 py-20 lg:py-24">
      <Container>
        <Reveal>
          <SectionTitle lead={lead} accent={accent} sub={sub} />
        </Reveal>
        <div className={`mt-12 grid gap-5 ${cols[columns]}`}>
          {items.map((it, i) => {
            const body = (
              <>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-vivid-wash">
                  <it.icon className="h-6 w-6 text-vivid" strokeWidth={1.7} />
                </span>
                <h3 className="mt-5 font-display text-[18px] font-bold leading-[1.25] tracking-[-0.02em] text-ink">
                  {it.title}
                </h3>
                <p className="mt-2 flex-1 text-[14.5px] leading-[1.6] text-ink-2">{it.body}</p>
                {it.to && (
                  <div className="mt-6 flex items-center justify-end">
                    {(
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-vivid text-white transition-transform group-hover:translate-x-1">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    )}
                  </div>
                )}
              </>
            )
            const cls =
              'group flex h-full flex-col rounded-2xl bg-paper p-6 shadow-[0_18px_40px_-28px_rgba(15,14,26,0.35)] ring-1 ring-rule'
            return (
              <Reveal key={it.title} delay={i * 0.05}>
                {it.to ? (
                  <SmartLink to={it.to} className={`${cls} transition-shadow hover:ring-vivid/40`}>
                    {body}
                  </SmartLink>
                ) : (
                  <div className={cls}>{body}</div>
                )}
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

/** A form (or fallback) in a card, beside a short pitch. */
export function FormBand({ id, lead, accent, sub, points = [], children }) {
  return (
    <section id={id} className="scroll-mt-24 bg-paper-2 py-20 lg:py-24">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <Reveal>
          <SectionTitle lead={lead} accent={accent} sub={sub} />
          {points.length > 0 && (
            <ul className="mt-8 space-y-3">
              {points.map((p) => (
                <li key={p} className="flex gap-3 text-[15px] leading-[1.6] text-ink-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-vivid" />
                  {p}
                </li>
              ))}
            </ul>
          )}
        </Reveal>
        <Reveal delay={0.08}>
          <div className="rounded-2xl bg-paper p-7 shadow-[0_24px_50px_-30px_rgba(15,14,26,0.35)] ring-1 ring-rule sm:p-9">
            {children}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

export function Disclaimer({ children }) {
  return (
    <Container className="pb-16 pt-8">
      <p className="mx-auto max-w-[80ch] text-center text-[13.5px] leading-[1.6] text-ink-2">
        {children}
      </p>
    </Container>
  )
}

/**
 * The enquiry form when the leads endpoint is live, otherwise an honest
 * pre-addressed email. Never a form that posts into a 404.
 */
export function LeadCapture({ kind, submitKind, interest, submitLabel, emailSubject }) {
  if (LEADS_ENABLED) {
    return (
      <EnquiryForm
        kind={kind}
        submitKind={submitKind}
        extra={interest ? { interest } : undefined}
        submitLabel={submitLabel}
      />
    )
  }
  return (
    <div>
      <p className="text-[15px] leading-[1.65] text-ink-2">
        Online applications open shortly. Until then, write to us and someone from the team will
        get back to you.
      </p>
      <Button
        to={`${CONTACT_MAILTO}?subject=${encodeURIComponent(emailSubject)}`}
        className="mt-6"
      >
        Email the team
      </Button>
    </div>
  )
}

/** A product call to action: opens the Orbitaly app, with email as a fallback. */
export function AppCta({ label, body }) {
  return (
    <div>
      {body && <p className="text-[15px] leading-[1.65] text-ink-2">{body}</p>}
      <Button to={APP_URL} className={body ? 'mt-6' : ''}>
        {label}
      </Button>
      <p className="mt-5 text-[13.5px] text-ink-3">
        Prefer to talk to someone?{' '}
        <a href={CONTACT_MAILTO} className="text-vivid underline underline-offset-2">
          Email the team
        </a>
      </p>
    </div>
  )
}
