import { Reveal, SectionHead } from '../components/ui'
import { ArrowRight } from 'lucide-react'
import { FUNDING_GAP_URL } from '../content/site'
import FundingCalculator from '../components/FundingCalculator'

/**
 * The fee schedule, made interactive: edit the cost lines, enter what the
 * family can contribute, and see the gap and an indicative EMI. The table
 * still opens on the worked example so the tuition-is-half argument lands
 * before anyone touches it.
 */
export default function PlanAndFund({ index } = {}) {
  return (
    <section id="fund" className="on-navy scroll-mt-20 bg-brand-deep py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="grid gap-x-20 gap-y-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Reveal>
              <SectionHead
                index={index}
                eyebrow="Plan & Fund"
                onNavy
                title="The cost of an education is not the cost of the course."
                lede="Tuition is the number everyone quotes, and it is rarely more than half of what the journey takes. Build the whole figure first, see the gap against what your family can put in, and only then look at what borrowing would cost each month."
              />
            </Reveal>

            <Reveal delay={0.1}>
              <a
                href={FUNDING_GAP_URL}
                className="group mt-10 inline-flex items-center gap-2.5 rounded-lg bg-white px-6 py-3.5 text-[15px] font-semibold text-brand-deep transition-colors hover:bg-paper-2"
              >
                Check your funding gap
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <p className="mt-6 max-w-[44ch] text-[15px] leading-[1.7] text-white/60">
                When funding is the blocker we route you to regulated bank and NBFC
                partners. They own the underwriting, the pricing and the decision. We own
                the planning, and making sure you understand what you're signing.
              </p>

              <p className="mt-6 max-w-[44ch] border-l-2 border-brand-bright/50 pl-5 text-[14px] leading-[1.7] text-white/50">
                We show the estimated cost of the journey separately from what you might be
                eligible to borrow. They are different numbers, and treating them as one is
                how people end up over-borrowing.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <FundingCalculator />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
