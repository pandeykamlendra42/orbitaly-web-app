/**
 * Homepage copy, as data.
 *
 * The sections that stay on the homepage below the hero and journey cards.
 * The hero, journey and product-page copy live in pages.js.
 */

/* ------------------------------ problems -------------------------------- */

// §3, written from the student's side rather than the parent's billing side.
export const PROBLEMS = [
  { q: 'What am I actually good at?', who: 'School · Class 11–12' },
  { q: 'Will this degree lead anywhere?', who: 'Undergraduate' },
  { q: 'India or abroad — and can we afford it?', who: 'PG · overseas aspirant' },
  { q: 'Which counsellor do I even trust?', who: 'Any stage' },
  { q: 'Why am I not getting shortlisted?', who: 'Final year · graduate' },
  { q: 'Nobody taught me how money works.', who: 'First job' },
]

/* --------------------------- plan & fund -------------------------------- */

/**
 * A worked example, and labelled as one on the page. §8's cost categories with
 * plausible figures for a two-year postgraduate programme in Bengaluru — the
 * point being the ratio, not the rupees: the course fee is about half.
 *
 * These are illustrative and must never be presented as a quote or an average.
 */
export const LEDGER = {
  caption: 'Worked example · 2-year postgraduate programme · Bengaluru',
  lines: [
    { label: 'Tuition / course fee', amount: 1200000, primary: true },
    { label: 'Hostel or accommodation', amount: 432000, note: '24 months' },
    { label: 'Food & daily living', amount: 288000 },
    { label: 'Books, laptop, equipment', amount: 110000, note: 'mostly one-time' },
    { label: 'Transport & commute', amount: 96000 },
    { label: 'Admission & security deposit', amount: 80000, note: 'one-time' },
    { label: 'Exam, admin & misc. fees', amount: 65000 },
  ],
}

/**
 * Defaults for the funding calculator on Plan & Fund. These are illustrative
 * starting points so the sliders open somewhere sensible — not rates or terms
 * offered by Orbitaly or any lending partner. The lender sets actual pricing.
 */
export const LOAN_ESTIMATE = {
  contribution: 500000, // what the family can put in, ₹
  rate: { min: 7, max: 16, step: 0.25, default: 10 }, // % per year
  tenure: { min: 1, max: 15, step: 1, default: 7 }, // years
}

/* ---------------------------- expert network ---------------------------- */

// §6 — what a student should be able to see about a counsellor before booking.
export const EXPERT_SIGNALS = [
  ['Credentials', 'Verified experience, not a self-written bio'],
  ['Specialisation', 'The countries and courses they actually work on'],
  ['Fees', 'Stated up front, before you book'],
  ['Incentives', 'Any commercial relationship with a university, disclosed'],
  ['Reasoning', 'Why this expert was matched to you specifically'],
  ['Comparison', 'Two or three side by side, so you choose'],
]

/* ------------------------------- overseas ------------------------------- */

export const OVERSEAS_STEPS = [
  'Career direction',
  'Country opportunity map',
  'Course & university shortlist',
  'Expert match',
  'Complete journey cost',
  'Funding gap',
]

/* --------------------------- lending partners --------------------------- */

/**
 * Licensed lenders we route to. Each entry is the whole claim we make about the
 * relationship — the band renders exactly this, so nothing gets embellished in
 * JSX. `logo` is resolved in the section from src/assets; keep the logos as the
 * partner publishes them, not recoloured to ours.
 */
export const LENDING_PARTNERS = [
  {
    id: 'icici',
    name: 'ICICI Bank',
    kind: 'Scheduled commercial bank · RBI regulated',
    role: '',
    href: 'https://www.icicibank.com/',
  },
]

/* -------------------------------- trust --------------------------------- */

export const TRUST_POINTS = [
  {
    term: 'How we make money',
    detail:
      'Partners pay us — lenders for well-prepared applicants, counsellors for matched students rather than cold leads. Where a recommendation carries a commercial relationship, we show it on the recommendation.',
  },
  {
    term: 'Who lends',
    detail:
      'Orbitaly is not a lender and not a bank. Any credit comes from a licensed bank or NBFC partner, which owns the underwriting, pricing, terms and the decision. We help you plan and route; they decide.',
  },
  {
    term: 'How matches are ranked',
    detail:
      "Our matching stays distinguishable from a counsellor's own recommendation. A platform that claims to cut through noise cannot quietly optimise for whoever pays most, so ranking is explained wherever it appears.",
  },
  {
    term: 'What we will not promise',
    detail:
      'No guaranteed jobs, admissions, loan approvals or investment returns. We help with discovery, readiness and fit — which is a real thing to offer, and enough of one.',
  },
  {
    term: 'Your data',
    detail:
      'Profile information reaches a counsellor or partner only with your consent, and you can withdraw it. Students under 18 are onboarded only with explicit parental consent.',
  },
]

/* ------------------------------- traction ------------------------------- */

/**
 * Reach figures for the stats band on the homepage and Plan & Fund
 * (sections/Traction.jsx). Numbers count up when the band scrolls into view.
 *
 * Only real, verifiable numbers go here — each must be backed by records we
 * could show a regulator or a journalist. A stat with `value: null` is not
 * rendered, and the whole band stays hidden until at least one has a value
 * and `asOf` is set. Only use a "+" suffix when the records support it.
 *
 * `value` is a plain number; `prefix`, `suffix` and `decimals` format it,
 * e.g. { value: 12.5, prefix: '₹', suffix: ' Cr', decimals: 1 } → ₹12.5 Cr.
 *
 * Disbursement is done by the lending partners, not Orbitaly — keep the
 * label saying so.
 */
export const TRACTION = {
  title: 'Orbitaly in numbers',
  asOf: 'November 2026', // month the figures were last checked
  stats: [
    { id: 'students', label: 'Students supported', value: 10, suffix: 'k+' },
    { id: 'colleges', label: 'Partner colleges & universities', value: 600, suffix: '+' },
    { id: 'schools', label: 'Partner schools', value: 300, suffix: '+' },
    { id: 'coaching', label: 'Partner coaching institutes', value: 300, suffix: '+' },
    { id: 'counsellors', label: 'Verified counsellors', value: 100, suffix: '+' },
    {
      id: 'disbursed',
      label: 'Loans disbursed through our lending partners',
      value: 100,
      prefix: '₹',
      suffix: ' Cr',
      decimals: 0,
    },
  ],
  // Optional one-line source note shown under the band.
  note: '',
}

/* ------------------------------ trust badge ----------------------------- */

/**
 * The homepage trust badge. Every line must be backed by something the site
 * already commits to — the lending partner list, the privacy policy, the
 * Trust page. No certification marks (ISO, "RBI registered", etc.) unless
 * Orbitaly actually holds them.
 */
export const TRUST_BADGE = {
  title: 'Safe, regulated and transparent',
  sub: 'What you can count on every time you use Orbitaly.',
  points: [
    {
      id: 'regulated',
      title: 'RBI-regulated lenders only',
      body: 'Loans come only from regulated bank and NBFC partners. Orbitaly is not a lender.',
    },
    {
      id: 'dpdp',
      title: 'Protected under the DPDP Act',
      body: 'Your personal data is handled under the Digital Personal Data Protection Act, 2023.',
    },
    {
      id: 'consent',
      title: 'Shared only with your consent',
      body: 'Your profile reaches a lender, counsellor or partner only when you agree.',
    },
    {
      id: 'grievance',
      title: 'A named grievance officer',
      body: 'A real person is accountable for your data and complaints.',
    },
  ],
  links: [
    { label: 'How Orbitaly works', to: '/trust' },
    { label: 'Privacy policy', to: '/privacy-policy' },
  ],
}
