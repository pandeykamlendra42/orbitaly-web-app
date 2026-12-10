/**
 * Site-wide facts and copy that are not owned by any one section.
 */

// The operating entity. Note: the v3 homepage comp carries a different name and
// CIN ("OrbitalyOS Labs Private Limited", U62099MH2026PTC473946) — that is a
// different company and must not be used here.
export const LEGAL_ENTITY = 'ORBITALYOS LABS PRIVATE LIMITED'

// TODO(orbitaly): needed before launch. Registered address and CIN for the
// entity above, for the footer. The v3 comp's Borivali address belongs to the
// other company.
export const REGISTERED_ADDRESS = ''
export const CIN = ''

// The shared inbox. Every "get in touch" affordance on the site opens a draft
// to this address; while LEADS_ENABLED is on, the partner and counsellor doors
// use the on-page enquiry form instead.
export const CONTACT_EMAIL = 'contactus@orbitaly.in'
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`

// The student survey has closed. The route is commented out in App.jsx; keep
// the path here so it can be switched back on for a future cohort.
// export const SURVEY_PATH = '/student-survey-v1'

// Partner pages — the Partners menu in the nav and the footer's Network column.
export const PARTNER_LINKS = [
  { label: 'Institute partners', href: '/institutions', note: 'Colleges, schools, coaching' },
  { label: 'Sourcing partners', href: '/sourcing-partners', note: 'Refer students, earn payouts' },
  { label: 'Counsellors', href: '/counsellors', note: 'Join the expert network' },
]

// An entry with `children` renders as a dropdown (desktop) / group (mobile).
export const NAV_LINKS = [
  { label: 'Learn', href: '/learn' },
  { label: 'Earn', href: '/earn' },
  { label: 'Grow', href: '/grow' },
  { label: 'Plan & Fund', href: '/plan-and-fund' },
  // Hidden for now; the /experts page itself is still live.
  // { label: 'Experts', href: '/experts' },
  { label: 'Partners', children: PARTNER_LINKS },
  { label: 'About', href: '/about' },
]

// The Orbitaly business WhatsApp number, used for the assistant's human
// fallback. International format, digits only (e.g. '919876543210').
// Override with VITE_WHATSAPP_NUMBER. TODO(orbitaly): set the business number.
export const WHATSAPP_NUMBER = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '')

// The Orbitaly web app. Product CTAs (check eligibility, funding gap, get
// started) go here. Override per environment with VITE_APP_URL — the default
// is the UAT build, so set the production URL before launch.
export const APP_URL = import.meta.env.VITE_APP_URL || 'https://uat.app.orbitaly.in/'

// Every "Check your funding gap" button. Follows APP_URL, so it moves to
// production with it.
export const FUNDING_GAP_URL = `${APP_URL.replace(/\/+$/, '')}/sign-in`

export const NAV_CTA = { label: 'Check funding gap', href: FUNDING_GAP_URL }

// Orbitaly's API (orbitaly-core). Empty means same origin: locally Vite proxies
// /api to the API on localhost (VITE_SURVEY_API_PROXY_TARGET, default :8080),
// and on Vercel vercel.json rewrites /api/v1/partner-enquiries to UAT
// (https://uat.app.orbitaly.in/api/v1). Same origin avoids CORS.
export const API_BASE_URL = (import.meta.env.VITE_ORBITALY_API_BASE_URL || '').replace(/\/$/, '')

// The partner portal, where sourcing partners sign up and sign in themselves.
// Override with VITE_PARTNER_PORTAL_URL — the default is UAT.
export const PARTNER_PORTAL_URL = (import.meta.env.VITE_PARTNER_PORTAL_URL || 'https://uat.partners.orbitaly.in').replace(/\/$/, '')
export const PARTNER_SIGNUP_URL = `${PARTNER_PORTAL_URL}/sign-up`
export const PARTNER_SIGNIN_URL = `${PARTNER_PORTAL_URL}/sign-in`
