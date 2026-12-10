import { useState } from 'react'
import { PageHero, FeatureCards, Steps, FormBand, AppCta } from '../components/kit'
import ComingSoonDialog from '../components/ComingSoonDialog'
import Overseas from '../sections/Overseas'
import { PILLAR_PAGES } from '../content/pages'

/** Learn, Earn and Grow share one layout; the content file differs. */
export default function PillarPage({ id }) {
  const p = PILLAR_PAGES[id]
  const [soonOpen, setSoonOpen] = useState(false)
  const openSoon = () => setSoonOpen(true)

  // A hero CTA with no destination is "Get started": the product isn't live yet.
  const ctas = p.hero.ctas.map((c) => (c.to ? c : { ...c, onClick: openSoon }))

  return (
    <main className="bg-paper">
      <PageHero {...p.hero} ctas={ctas} />
      <FeatureCards id="inside" {...p.inside} />
      <Steps lead={p.steps.lead} accent={p.steps.accent} steps={p.steps.items} />
      {p.showOverseas && <Overseas />}
      <FormBand id="start" lead={p.start.lead} accent={p.start.accent} sub={p.start.sub}>
        <AppCta label="Get started" body={p.start.ctaBody} onClick={openSoon} />
      </FormBand>
      <ComingSoonDialog
        open={soonOpen}
        onClose={() => setSoonOpen(false)}
        icon={p.hero.chipIcon}
        {...p.soon}
      />
    </main>
  )
}
