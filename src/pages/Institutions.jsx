import { PageHero, FeatureCards, Steps, FormBand, LeadCapture } from '../components/kit'
import { INSTITUTIONS_PAGE } from '../content/pages'

export default function Institutions() {
  const p = INSTITUTIONS_PAGE
  return (
    <main className="bg-paper">
      <PageHero {...p.hero} />
      <FeatureCards id="who" {...p.who} />
      <Steps lead={p.steps.lead} accent={p.steps.accent} steps={p.steps.items} />
      <FormBand
        id="partner"
        lead={p.partner.lead}
        accent={p.partner.accent}
        sub={p.partner.sub}
        points={p.partner.points}
      >
        <LeadCapture
          kind="partner"
          submitLabel="Start a conversation"
          emailSubject="Orbitaly partnership enquiry"
        />
      </FormBand>
    </main>
  )
}
