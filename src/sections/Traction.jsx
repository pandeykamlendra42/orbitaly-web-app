import { Reveal } from '../components/ui'
import { Container } from '../components/kit'
import { TRACTION } from '../content/home'

/**
 * Reach in numbers. Renders nothing until TRACTION has real figures and an
 * as-of date — see the rules on TRACTION in content/home.js.
 */
export default function Traction() {
  const stats = TRACTION.stats.filter((s) => s.value != null && s.value !== '')
  if (!stats.length || !TRACTION.asOf) return null

  return (
    <section aria-label="Orbitaly in numbers" className="bg-paper pb-20 lg:pb-24">
      <Container>
        <Reveal>
          <dl
            className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-vivid/10 ring-1 ring-vivid/10 [&>*:last-child:nth-child(odd)]:col-span-2 lg:[&>*:last-child:nth-child(odd)]:col-span-1 ${
              stats.length >= 5 ? 'lg:grid-cols-5' : stats.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            }`}
          >
            {stats.map((s) => (
              <div key={s.id} className="flex flex-col-reverse gap-1.5 bg-vivid-wash/70 px-6 py-7 text-center">
                <dt className="text-[13.5px] font-medium leading-[1.35] text-ink-2">{s.label}</dt>
                <dd className="font-display text-[2rem] font-bold tracking-[-0.03em] text-vivid sm:text-[2.4rem]">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-center text-[12.5px] text-ink-3">
            As of {TRACTION.asOf}.{TRACTION.note && ` ${TRACTION.note}`}
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
