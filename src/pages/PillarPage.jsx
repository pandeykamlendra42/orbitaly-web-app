import { PageHero, FeatureCards, Steps, FormBand, AppCta } from '../components/kit'
import Overseas from '../sections/Overseas'
import { PILLAR_PAGES } from '../content/pages'

/** Learn, Earn and Grow share one layout; the content file differs. */
export default function PillarPage({ id }) {
  const p = PILLAR_PAGES[id]
  return (
    <main className="bg-paper">
      <PageHero {...p.hero} />
      <FeatureCards id="inside" {...p.inside} />
      <Steps lead={p.steps.lead} accent={p.steps.accent} steps={p.steps.items} />
      {p.showOverseas && <Overseas />}
      <FormBand id="start" lead={p.start.lead} accent={p.start.accent} sub={p.start.sub}>
        <AppCta label="Get started" body={p.start.ctaBody} />
      </FormBand>
    </main>
  )
}
