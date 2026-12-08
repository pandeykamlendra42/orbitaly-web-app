/**
 * Page photography, resolved by key.
 *
 * Drop `<key>.jpg|jpeg|png|webp` into src/assets/photos/ and every slot using
 * that key picks it up on the next build — no code change. Until a file exists
 * the slot falls back to one of the original site photos, so a page never
 * renders an empty frame.
 *
 * Keys in use: learn, plan-fund, fund-hero, earn, grow, education-loan, personal-loan,
 * experts, institutions, sourcing, counsellors.
 */
import campus from '../assets/campus-dusk.jpg'
import parents from '../assets/parent-morning.jpg'
import desk from '../assets/basket-flatlay.jpg'

const FOUND = Object.fromEntries(
  Object.entries(
    import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp}', {
      eager: true,
      import: 'default',
    }),
  ).map(([path, url]) => [path.split('/').pop().replace(/\.[^.]+$/, ''), url]),
)

const FALLBACK = {
  learn: campus,
  institutions: campus,
  'plan-fund': parents,
  'fund-hero': parents,
  'education-loan': parents,
  'personal-loan': parents,
  experts: parents,
  counsellors: parents,
  sourcing: desk,
  earn: desk,
  grow: desk,
}

export function photo(key) {
  return FOUND[key] ?? FALLBACK[key] ?? campus
}
