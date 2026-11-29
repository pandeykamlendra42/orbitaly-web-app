import {
  PageHero,
  IconStrip,
  Steps,
  AssuranceBar,
  FormBand,
  AppCta,
  Disclaimer,
} from '../components/kit'
import { LOANS, LOAN_DISCLAIMER } from '../content/pages'

/** Education and personal loans share one template, per the Plan & Fund mock. */
export default function LoanPage({ id }) {
  const l = LOANS[id]
  return (
    <main className="bg-paper">
      <PageHero {...l.hero} />
      <IconStrip {...l.uses} />
      <Steps
        id="how"
        lead="Your application,"
        accent="one step at a time."
        steps={l.steps}
        phoneTitle="Your loan journey"
        note="Disbursal follows lender approval and completion of requirements."
      />
      <AssuranceBar items={l.assurance} />
      <FormBand
        id="apply"
        lead={l.apply.lead}
        accent={l.apply.accent}
        sub={l.apply.sub}
        points={l.apply.points}
      >
        <AppCta label={l.apply.cta} body={l.apply.ctaBody} />
      </FormBand>
      <Disclaimer>{LOAN_DISCLAIMER}</Disclaimer>
    </main>
  )
}
