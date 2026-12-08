import { PageHero, FeatureCards, Steps, FormBand } from '../components/kit'
import WhatsAppForm from '../components/WhatsAppForm'
import { PARTNER_PAGES } from '../content/pages'

/* Institute partners, sourcing partners and counsellors: who it's for, what
   they get, how the tie-up works, and a WhatsApp enquiry. */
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
        <WhatsAppForm
          intro={p.enquiry.intro}
          fields={p.enquiry.fields}
          submitLabel={p.enquiry.submitLabel}
        />
      </FormBand>
    </main>
  )
}
