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
 * Reach figures for the stats band (sections/Traction.jsx).
 *
 * Only real, verifiable numbers go here — each must be backed by records we
 * could show a regulator or a journalist. A stat with `value: null` is not
 * rendered, and the whole band stays hidden until at least one has a value
 * and `asOf` is set. Never round up into a "+" the records don't support.
 *
 * Disbursement is done by the lending partners, not Orbitaly — keep the
 * label saying so.
 */
export const TRACTION = {
  asOf: '', // e.g. 'November 2026'
  stats: [
    { id: 'colleges', label: 'Colleges & universities', value: null },
    { id: 'schools', label: 'Schools', value: null },
    { id: 'coaching', label: 'Coaching institutes', value: null },
    { id: 'students', label: 'Students supported', value: null },
    { id: 'disbursed', label: 'Loans disbursed through our lending partners', value: null },
  ],
  // Optional one-line source note shown under the band.
  note: '',
}
