import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { Suspense, lazy, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Landing from './pages/Landing'
import Trust from './pages/Trust'
import Privacy from './pages/Privacy'
import About from './pages/About'
import PillarPage from './pages/PillarPage'
import FundHub from './pages/FundHub'
import LoanPage from './pages/LoanPage'
import Experts from './pages/Experts'
import PartnerPage from './pages/PartnerPage'
import { SURVEY_ROUTES } from './modules/survey/routes'
import { SURVEY_ADMIN_ROUTES } from './modules/survey-admin/routes'
import { ASSISTANT_ENABLED } from './modules/assistant/config'
import { SITE_NAME, OG_IMAGE, SITE_URL, pageFor, canonicalFor } from './content/seo'

// The survey is a self-contained module with its own chrome, and it shipped on
// the public build while the college cohort was answering it. The research has
// now closed, so the route is switched off below — the module stays in the tree
// so it can be re-enabled for a future cohort.
// const SurveyPage = lazy(() => import('./modules/survey/SurveyPage'))

// Internal analytics over the read-only admin API. Lazy for the same reason,
// and because no public visitor should ever download it.
const SurveyAdminPage = lazy(() => import('./modules/survey-admin/AdminPage'))

// The floating Orbitaly Assistant. Lazy so the chat code never delays the
// first paint of a marketing page.
const AssistantWidget = lazy(() => import('./modules/assistant/AssistantWidget'))

// Reset scroll between pages — but the nav links to in-page anchors as "/#learn",
// so a hash has to win, otherwise arriving from /trust lands at the top instead
// of the section that was asked for.
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

// Title, description, canonical and social tags for the current page. The
// prerendered HTML already carries them; this keeps them right after in-app
// navigation, by updating the tags in place rather than adding duplicates.
function setTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

function RouteMeta() {
  const { pathname } = useLocation()
  useEffect(() => {
    const page = pageFor(pathname)
    if (!page) return
    const url = canonicalFor(page.path)
    document.title = page.title
    const meta = (key, value, prop = 'name') =>
      setTag(`meta[${prop}="${key}"]`, () => {
        const m = document.createElement('meta')
        m.setAttribute(prop, key)
        return m
      }, 'content', value)
    meta('description', page.description)
    meta('og:title', page.title, 'property')
    meta('og:description', page.description, 'property')
    meta('og:url', url, 'property')
    meta('og:site_name', SITE_NAME, 'property')
    meta('og:image', `${SITE_URL}${OG_IMAGE}`, 'property')
    setTag('link[rel="canonical"]', () => {
      const l = document.createElement('link')
      l.rel = 'canonical'
      return l
    }, 'href', url)
  }, [pathname])
  return null
}

// The survey carries its own progress header and submit bar; the marketing nav
// and footer would only offer ways to abandon it half-answered.
const CHROMELESS_ROUTES = [...SURVEY_ROUTES, ...SURVEY_ADMIN_ROUTES]

function MarketingChrome({ children }) {
  const { pathname } = useLocation()
  if (CHROMELESS_ROUTES.includes(pathname)) return null
  return children
}

// Everything inside the router. The browser wraps it in BrowserRouter; the
// build-time prerender (entry-server.jsx) wraps it in StaticRouter.
export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <RouteMeta />
      <MarketingChrome>
        <Navbar />
      </MarketingChrome>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/about" element={<About />} />
          <Route path="/learn" element={<PillarPage key="learn" id="learn" />} />
          <Route path="/earn" element={<PillarPage key="earn" id="earn" />} />
          <Route path="/grow" element={<PillarPage key="grow" id="grow" />} />
          <Route path="/plan-and-fund" element={<FundHub />} />
          <Route
            path="/plan-and-fund/education-loan"
            element={<LoanPage key="education-loan" id="education-loan" />}
          />
          <Route
            path="/plan-and-fund/personal-loan"
            element={<LoanPage key="personal-loan" id="personal-loan" />}
          />
          <Route path="/experts" element={<Experts />} />
          <Route path="/institutions" element={<PartnerPage key="institutions" id="institutions" />} />
          <Route
            path="/sourcing-partners"
            element={<PartnerPage key="sourcing" id="sourcing" />}
          />
          <Route
            path="/counsellors"
            element={<PartnerPage key="counsellors" id="counsellors" />}
          />
          <Route path="/trust" element={<Trust />} />
          <Route path="/privacy-policy" element={<Privacy />} />
          {/* The privacy policy PDF cites this URL for the lender list. */}
          <Route path="/Lending_Partners" element={<Navigate to="/#lenders" replace />} />
          {/* Survey closed — see the note on SurveyPage above. */}
          {/* <Route path="/student-survey-v1" element={<SurveyPage />} /> */}
          <Route path="/survey-analytics" element={<SurveyAdminPage />} />
          {/* Anything else — including old demo links people may have saved. */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <MarketingChrome>
        <Footer />
        {ASSISTANT_ENABLED && (
          <Suspense fallback={null}>
            <AssistantWidget />
          </Suspense>
        )}
      </MarketingChrome>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
