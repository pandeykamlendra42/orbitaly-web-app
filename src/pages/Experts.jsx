import { PageHero, Steps } from '../components/kit'
import ExpertNetwork from '../sections/ExpertNetwork'
import { EXPERTS_PAGE } from '../content/pages'

export default function Experts() {
  const p = EXPERTS_PAGE
  return (
    <main className="bg-paper">
      <PageHero {...p.hero} />
      <Steps id="how" lead={p.steps.lead} accent={p.steps.accent} steps={p.steps.items} />
      <ExpertNetwork />
    </main>
  )
}
