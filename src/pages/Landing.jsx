import HomeHero from '../sections/HomeHero'
import Journey from '../sections/Journey'
import Traction from '../sections/Traction'
import TrustBadge from '../sections/TrustBadge'
import Problems from '../sections/Problems'
import LendingPartners from '../sections/LendingPartners'
import TrustSummary from '../sections/TrustSummary'
import ThreeDoors from '../sections/ThreeDoors'

// The hero and journey cards say what Orbitaly is and send each visitor to the
// page for their stage. Detail lives on those pages (Learn, Earn, Grow,
// Plan & Fund, Experts); what stays here is the case for trusting us — what
// students face, who lends, how we make money, how to get involved. LendingPartners stays unnumbered: it is evidence, not a movement.
export default function Landing() {
  return (
    <main className="bg-paper">
      <HomeHero />
      <Journey />
      <Traction />
      <TrustBadge />
      <Problems index={1} />
      <LendingPartners />
      <TrustSummary index={2} />
      <ThreeDoors index={3} />
    </main>
  )
}
