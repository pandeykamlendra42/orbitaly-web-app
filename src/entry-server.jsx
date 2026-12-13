// Build-time only: renders one route to HTML for scripts/prerender.mjs, so
// crawlers (and people before the JS loads) get real content, not an empty div.
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './App.jsx'

export { PAGES, SITE_URL, SITE_NAME, OG_IMAGE, DISALLOW, canonicalFor } from './content/seo.js'
export { LEGAL_ENTITY, CONTACT_EMAIL } from './content/site.js'

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>,
  )
}
