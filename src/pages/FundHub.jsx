import { Steps, Disclaimer } from '../components/kit'
import FundHero from '../sections/FundHero'
import PlanAndFund from '../sections/PlanAndFund'
import LendingPartners from '../sections/LendingPartners'
import { FUND_HUB, LOAN_DISCLAIMER } from '../content/pages'

export default function FundHub() {
  return (
    <main className="bg-paper">
      <FundHero />
      <Steps id="how" lead={FUND_HUB.steps.lead} accent={FUND_HUB.steps.accent} steps={FUND_HUB.steps.items} />
      <div id="cost" className="scroll-mt-20">
        <PlanAndFund />
      </div>
      <LendingPartners />
      <Disclaimer>{LOAN_DISCLAIMER}</Disclaimer>
    </main>
  )
}
