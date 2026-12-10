import { ArrowUpRight } from 'lucide-react'
import { PageHero, FeatureCards, Steps, FormBand } from '../components/kit'
import PartnerEnquiryForm from '../components/PartnerEnquiryForm'
import { PARTNER_PAGES } from '../content/pages'

/* Institute partners, sourcing partners and counsellors: who it's for, what
   they get, how the tie-up works, and how to start. Institutes and counsellors
   send an enquiry to Orbitaly; sourcing partners sign up in the partner portal. */
export default function PartnerPage({ id }) {
  const p = PARTNER_PAGES[id]
  return (
    <main className="bg-paper">
      <PageHero {...p.hero} />
      <FeatureCards id="who" {...p.who} />
      <div className="bg-vivid-wash/40">
        <FeatureCards id="benefits" columns={3} {...p.benefits} />
      </div>
      <Steps
        id="how"
        lead={p.steps.lead}
        accent={p.steps.accent}
        steps={p.steps.items}
        note={p.steps.note}
      />
      <FormBand
        id="enquire"
        lead={p.enquiry.lead}
        accent={p.enquiry.accent}
        sub={p.enquiry.sub}
        points={p.enquiry.points}
      >
        {p.enquiry.signup ? (
          <SignUpCard {...p.enquiry.signup} />
        ) : (
          <PartnerEnquiryForm kind={p.enquiry.kind} fields={p.enquiry.fields} submitLabel={p.enquiry.submitLabel} />
        )}
      </FormBand>
    </main>
  )
}

function SignUpCard({ title, body, label, url, signInLabel, signInUrl }) {
  return (
    <div className="flex flex-col items-start gap-4" data-testid="partner-signup-card">
      <h3 className="font-display text-[22px] font-semibold text-ink">{title}</h3>
      <p className="text-[15px] leading-relaxed text-ink-2">{body}</p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-vivid px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-vivid-deep"
        data-testid="partner-signup-link"
      >
        {label}
        <ArrowUpRight className="h-4.5 w-4.5" aria-hidden />
      </a>
      <a href={signInUrl} target="_blank" rel="noopener noreferrer" className="text-[14px] font-semibold text-vivid underline">
        {signInLabel}
      </a>
    </div>
  )
}
