/**
 * Runs after `vite build`. Renders every public page in src/content/seo.js to
 * static HTML so search engines and AI crawlers, which often don't run
 * JavaScript, see the real title, description and content of each page.
 * Also writes sitemap.xml and robots.txt from the same list.
 *
 *   dist/index.html            → /
 *   dist/about.html            → /about   (vercel.json "cleanUrls" serves
 *   dist/plan-and-fund/education-loan.html …  each file without .html)
 *
 * Unknown URLs still fall back to dist/index.html (vercel.json), which the
 * browser app then routes.
 */
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const { render, PAGES, SITE_URL, SITE_NAME, OG_IMAGE, DISALLOW, canonicalFor, LEGAL_ENTITY, CONTACT_EMAIL } =
  await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const template = await readFile(join(dist, 'index.html'), 'utf8')
if (!template.includes('<!--seo-->') || !template.includes('<!--app-->')) {
  throw new Error('index.html is missing the <!--seo--> or <!--app--> placeholder')
}

const organisation = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  legalName: LEGAL_ENTITY,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/orbitaly-mark.svg`,
  email: CONTACT_EMAIL,
  description: PAGES[0].description,
}
const website = { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url: `${SITE_URL}/` }

function head(page) {
  const url = canonicalFor(page.path)
  const image = `${SITE_URL}${OG_IMAGE}`
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ]
  if (page.path === '/') {
    for (const data of [organisation, website]) {
      tags.push(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`)
    }
  }
  return tags.join('\n    ')
}

for (const page of PAGES) {
  const app = render(page.path)
  if (!app.includes('<main')) throw new Error(`${page.path} rendered without a <main> element`)
  const html = template
    .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, head(page))
    .replace('<!--app-->', app)
  const file = page.path === '/' ? join(dist, 'index.html') : join(dist, `${page.path.slice(1)}.html`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
}

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map(
  (p) => `  <url>
    <loc>${canonicalFor(p.path)}</loc>
    <lastmod>${today}</lastmod>
    <priority>${p.priority.toFixed(1)}</priority>
  </url>`,
).join('\n')}
</urlset>
`
await writeFile(join(dist, 'sitemap.xml'), sitemap)

// Everyone, including AI search crawlers (GPTBot, PerplexityBot, Google-Extended…),
// may read the public pages. Only internal tools are closed.
const robots = `User-agent: *
Allow: /
${DISALLOW.map((d) => `Disallow: ${d}`).join('\n')}

Sitemap: ${SITE_URL}/sitemap.xml
`
await writeFile(join(dist, 'robots.txt'), robots)

await rm(ssrDir, { recursive: true, force: true })
console.log(`prerendered ${PAGES.length} pages, sitemap.xml and robots.txt`)
