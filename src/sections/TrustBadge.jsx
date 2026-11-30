import { ShieldCheck, Landmark, LockKeyhole, UserCheck, Handshake, ArrowRight } from 'lucide-react'
import { Reveal } from '../components/ui'
import { Container, SmartLink } from '../components/kit'
import { TRUST_BADGE } from '../content/home'

const ICONS = { regulated: Landmark, dpdp: LockKeyhole, consent: Handshake, grievance: UserCheck }

/** The homepage trust badge — a seal plus four claims the site can back up. */
export default function TrustBadge() {
  const t = TRUST_BADGE
  return (
    <section aria-labelledby="trust-badge-title" className="bg-paper pb-20 lg:pb-24">
      <Container>
        <Reveal>
          <div className="grid items-center gap-8 rounded-3xl bg-emerald-50/70 p-6 ring-1 ring-emerald-100 sm:p-10 lg:grid-cols-[auto_1fr] lg:gap-12">
            {/* The seal. */}
            <div className="flex items-center gap-5 lg:flex-col lg:text-center">
              <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-paper shadow-[0_14px_30px_-16px_rgba(15,107,74,0.55)] ring-4 ring-emerald-200 lg:h-28 lg:w-28">
                <span
                  aria-hidden="true"
                  className="absolute inset-2 rounded-full border border-dashed border-emerald-300"
                />
                <ShieldCheck className="h-11 w-11 text-state-live lg:h-12 lg:w-12" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <div className="lg:max-w-[16ch]">
                <h2
                  id="trust-badge-title"
                  className="font-display text-[1.35rem] font-bold leading-[1.2] tracking-[-0.025em] text-ink sm:text-[1.5rem]"
                >
                  {t.title}
                </h2>
                <p className="mt-1.5 text-[13.5px] leading-[1.5] text-ink-2">{t.sub}</p>
              </div>
            </div>

            <div>
              <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {t.points.map((p) => {
                  const Icon = ICONS[p.id]
                  return (
                    <li key={p.id} className="flex gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-paper ring-1 ring-emerald-100">
                        <Icon className="h-5 w-5 text-state-live" strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-[16px] font-bold tracking-[-0.015em] text-ink">
                          {p.title}
                        </p>
                        <p className="mt-1 text-[14px] leading-[1.55] text-ink-2">{p.body}</p>
                      </div>
                    </li>
                  )
                })}
              </ul>
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 border-t border-emerald-100 pt-5">
                {t.links.map((l) => (
                  <SmartLink
                    key={l.label}
                    to={l.to}
                    className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-state-live"
                  >
                    {l.label}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </SmartLink>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
