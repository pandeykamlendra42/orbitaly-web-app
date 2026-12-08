import { ArrowRight } from 'lucide-react'
import { Reveal } from '../components/ui'
import { Container, Chip, SmartLink } from '../components/kit'
import { JOURNEY } from '../content/pages'
import { photo } from '../lib/photos'

/* "One journey. Your next step." — the stations as linked cards, joined by a
   rule on wide screens so they read as a sequence rather than a menu. Five
   cards: 2 per row on tablets, 3 + 2 (centred) on laptops, one row from xl. */
export default function Journey() {
  return (
    <section id="journey" className="scroll-mt-20 bg-paper pb-24 pt-10 lg:pb-28">
      <Container>
        <Reveal>
          <div className="flex items-center gap-6">
            <span className="hidden h-px flex-1 bg-vivid/25 sm:block" />
            <h2 className="text-center font-display text-[1.9rem] font-bold tracking-[-0.03em] text-ink sm:text-[2.4rem]">
              One journey. Your next step.
            </h2>
            <span className="hidden h-px flex-1 bg-vivid/25 sm:block" />
          </div>
        </Reveal>

        <ol className="relative mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-6 xl:grid-cols-5 xl:gap-5">
          {/* The connecting rule, behind the cards at mid-height. */}
          <span
            aria-hidden="true"
            className="absolute inset-x-[10%] top-[55%] hidden h-px bg-vivid/30 xl:block"
          />
          {JOURNEY.map((j, i) => (
            <Reveal
              key={j.id}
              delay={i * 0.06}
              className={`relative lg:col-span-2 xl:col-span-1 ${
                i === 3 ? 'lg:col-start-2 xl:col-start-auto' : ''
              } ${i === JOURNEY.length - 1 && JOURNEY.length % 2 ? 'sm:col-span-2 sm:mx-auto sm:w-[calc(50%-12px)] lg:mx-0 lg:w-auto' : ''}`}
            >
              <li className="h-full">
                <SmartLink
                  to={j.to}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl bg-paper shadow-[0_22px_45px_-28px_rgba(15,14,26,0.4)] ring-1 ring-rule transition-shadow hover:ring-vivid/40"
                >
                  <img
                    src={photo(j.photo)}
                    alt=""
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-6 xl:p-5">
                    <Chip icon={j.icon} className="self-start">
                      {j.tag}
                    </Chip>
                    <h3 className="mt-4 font-display text-[21px] font-bold xl:text-[19px] leading-[1.2] tracking-[-0.025em] text-ink">
                      {j.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[15px] leading-[1.5] text-ink-2 xl:text-[14px]">{j.sub}</p>
                    <div className="mt-6 flex items-center justify-end">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-vivid text-white transition-transform group-hover:translate-x-1">
                        <ArrowRight className="h-4 w-4" />
                        <span className="sr-only">Open {j.tag}</span>
                      </span>
                    </div>
                  </div>
                </SmartLink>
              </li>
              {/* Node on the rule between cards. */}
              {i < JOURNEY.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -right-[17px] top-[55%] z-10 hidden h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-vivid bg-paper xl:block"
                />
              )}
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}
