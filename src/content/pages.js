/**
 * Copy for the product pages and the homepage journey, as data.
 *
 * Product CTAs open the Orbitaly app (APP_URL in site.js). Loan pages
 * describe a lender-led process and never promise approval, rates or
 * timelines.
 */
import {
  GraduationCap,
  Wallet,
  Briefcase,
  ChartNoAxesCombined,
  Plane,
  House,
  HeartPulse,
  Users,
  Ellipsis,
  Search,
  FileText,
  Layers,
  Handshake,
  ShieldCheck,
  LockKeyhole,
  Laptop,
  Headphones,
  Calendar,
  Coins,
  Compass,
  Map,
  Target,
  BookOpen,
  Building2,
  Landmark,
  Megaphone,
  UserCheck,
  BadgeCheck,
  PiggyBank,
  CreditCard,
  Receipt,
  TrendingUp,
  Route,
  ClipboardList,
  MessageCircle,
  School,
  Globe,
  Calculator,
  Eye,
} from 'lucide-react'
import { APP_URL } from './site'

/* ------------------------------ homepage --------------------------------- */

export const HOME_HERO = {
  eyebrow: 'Learn · Earn · Grow',
  lead: 'Your future is bigger than one decision.',
  accent: 'Find your next move.',
  sub: 'Explore courses and institutions in India and abroad. Plan education costs, prepare for work and build financial confidence.',
  ctas: [
    { label: 'Explore Orbitaly', to: APP_URL },
    { label: 'See the journey', to: '/#journey' },
  ],
  tagline: 'Human-powered AI. One connected journey.',
}

// The four stations, in order. Drives the hero carousel, the journey cards
// and the nav. `photo` is a key for lib/photos.js.
export const JOURNEY = [
  {
    id: 'learn',
    tag: 'Learn',
    icon: GraduationCap,
    title: 'Find your direction',
    sub: 'Career discovery, institution & course finalisation',
    heroTitle: 'Find the study path that fits you.',
    heroSub: 'India and abroad.',
    to: '/learn',
    photo: 'learn',
  },
  {
    id: 'fund',
    tag: 'Plan & Fund',
    icon: Wallet,
    title: 'Make a practical plan',
    sub: 'Discover the complete cost & identify the funding gap to close with available funding options',
    heroTitle: 'Know the real cost, then fund it.',
    heroSub: 'Education and personal loans.',
    to: '/plan-and-fund',
    photo: 'plan-fund',
  },
  {
    id: 'earn',
    tag: 'Earn',
    icon: Briefcase,
    title: 'Put your skills to work',
    sub: 'Discover any skill gaps for your target role and apply to internships or jobs',
    heroTitle: 'Turn what you can do into work.',
    heroSub: 'Projects, internships, first roles.',
    to: '/earn',
    photo: 'earn',
  },
  {
    id: 'grow',
    tag: 'Grow',
    icon: ChartNoAxesCombined,
    title: 'Build financial confidence',
    sub: 'Money habits and future goals',
    heroTitle: 'Build money confidence early.',
    heroSub: 'Habits, credit and goals.',
    to: '/grow',
    photo: 'grow',
  },
]

/* --------------------------- learn / earn / grow ------------------------- */

const startBand = (what) => ({
  lead: 'Start your',
  accent: 'journey.',
  sub: `Open Orbitaly, tell us where you are, and ${what}.`,
  ctaBody: 'It takes a few minutes and you can pick up where you left off.',
})

export const PILLAR_PAGES = {
  learn: {
    hero: {
      crumbs: [{ label: 'Home', to: '/' }, { label: 'Learn' }],
      chip: 'Learn',
      chipIcon: GraduationCap,
      lead: 'Find the study path',
      accent: 'that fits you.',
      sub: 'Understand your strengths, explore careers, and shortlist courses and institutions in India and abroad — before you commit time and money.',
      features: [
        { icon: Compass, label: 'Career direction' },
        { icon: Globe, label: 'India & abroad' },
        { icon: UserCheck, label: 'Verified experts' },
      ],
      ctas: [
        { label: 'Get started', to: APP_URL },
        { label: "What's inside", to: '#inside' },
      ],
      photoKey: 'learn',
      photoAlt: 'Two students walking on a university campus',
      card: {
        title: 'Your direction, step by step.',
        items: [
          { icon: Target, label: 'Strengths & interests' },
          { icon: Route, label: 'Career paths' },
          { icon: School, label: 'Course shortlist' },
        ],
      },
    },
    inside: {
      lead: "What's",
      accent: 'inside.',
      sub: 'Four tools that take you from "I don\'t know" to a shortlist you can act on.',
      items: [
        {
          icon: Target,
          title: 'Future Fit Check',
          body: 'A short diagnostic that turns your strengths and interests into career directions.',
        },
        {
          icon: Map,
          title: 'Career GPS',
          body: 'Each direction with the courses, skills and next actions behind it.',
        },
        {
          icon: School,
          title: 'Course & college navigator',
          body: 'Shortlist courses and institutions in India and abroad that match your profile.',
        },
        {
          icon: ClipboardList,
          title: 'Skill Gap Map',
          body: 'What you have, what the path needs, and the shortest way to close the gap.',
        },
      ],
    },
    steps: {
      lead: 'From question',
      accent: 'to shortlist.',
      items: [
        { icon: MessageCircle, title: 'Tell us about you', body: 'Stage, interests, constraints.' },
        { icon: Target, title: 'See your fit', body: 'Directions ranked, with reasons.' },
        { icon: BookOpen, title: 'Explore paths', body: 'Courses, colleges, countries.' },
        { icon: UserCheck, title: 'Talk to an expert', body: 'When you want a second view.' },
      ],
    },
    showOverseas: true,
    start: startBand('see the study paths that fit you'),
  },

  earn: {
    hero: {
      crumbs: [{ label: 'Home', to: '/' }, { label: 'Earn' }],
      chip: 'Earn',
      chipIcon: Briefcase,
      lead: 'Put your skills',
      accent: 'to work.',
      sub: 'Projects, internships and entry-level roles matched to your profile — with a plain explanation of why each fits and what you are missing.',
      features: [
        { icon: Target, label: 'Matched to you' },
        { icon: Eye, label: 'Clear fit reasons' },
        { icon: FileText, label: 'Portfolio-ready' },
      ],
      ctas: [
        { label: 'Get started', to: APP_URL },
        { label: "What's inside", to: '#inside' },
      ],
      photoKey: 'earn',
      photoAlt: 'A young professional working at a laptop',
      card: {
        title: 'Your first roles, explained.',
        items: [
          { icon: Search, label: 'Opportunity match' },
          { icon: BadgeCheck, label: 'Fitment score' },
          { icon: FileText, label: 'Application help' },
        ],
      },
    },
    inside: {
      lead: "What's",
      accent: 'inside.',
      sub: 'Built for students and graduates who are ready to start earning.',
      items: [
        {
          icon: Search,
          title: 'Opportunity match',
          body: 'Internships, projects and roles filtered to what actually fits your profile.',
        },
        {
          icon: BadgeCheck,
          title: 'Fitment score',
          body: 'How well you match each role, and the gaps that hold you back.',
        },
        {
          icon: Layers,
          title: 'Profile-to-portfolio',
          body: 'Turn coursework and projects into a portfolio employers can read.',
        },
        {
          icon: FileText,
          title: 'Application copilot',
          body: 'Tailor your CV and answers to each application, without the guesswork.',
        },
      ],
    },
    steps: {
      lead: 'From profile',
      accent: 'to first role.',
      items: [
        { icon: UserCheck, title: 'Build your profile', body: 'Skills, projects, preferences.' },
        { icon: Search, title: 'See matches', body: 'With the reason for each.' },
        { icon: ClipboardList, title: 'Close the gaps', body: 'Short, specific next steps.' },
        { icon: Handshake, title: 'Apply with confidence', body: 'Tailored, not copy-paste.' },
      ],
    },
    start: startBand('find work that fits your skills'),
  },

  grow: {
    hero: {
      crumbs: [{ label: 'Home', to: '/' }, { label: 'Grow' }],
      chip: 'Grow',
      chipIcon: ChartNoAxesCombined,
      lead: 'Build financial',
      accent: 'confidence early.',
      sub: 'The money skills nobody teaches — budgeting, credit, taxes, saving and investing — alongside goals you set for yourself.',
      features: [
        { icon: PiggyBank, label: 'Saving habits' },
        { icon: CreditCard, label: 'Credit basics' },
        { icon: Target, label: 'Your own goals' },
      ],
      ctas: [
        { label: 'Get started', to: APP_URL },
        { label: "What's inside", to: '#inside' },
      ],
      photoKey: 'grow',
      photoAlt: 'A young woman planning in a notebook beside a laptop',
      card: {
        title: 'Money skills, made simple.',
        items: [
          { icon: Calculator, label: 'Budget' },
          { icon: CreditCard, label: 'Credit readiness' },
          { icon: TrendingUp, label: 'Goals' },
        ],
      },
    },
    inside: {
      lead: "What's",
      accent: 'inside.',
      sub: 'Education, not investment advice. We will never promise returns.',
      items: [
        {
          icon: ClipboardList,
          title: 'Financial Fitness Check',
          body: 'Where you stand today on budgeting, saving, credit and tax basics.',
        },
        {
          icon: Receipt,
          title: 'First Salary Mode',
          body: 'What to do with your first payslip: tax, savings and the bills that come with it.',
        },
        {
          icon: Target,
          title: 'Goal Builder',
          body: 'Set a goal — a laptop, a course, a trip — and a plan to reach it.',
        },
        {
          icon: CreditCard,
          title: 'Credit readiness',
          body: 'How credit scores work and how to build one responsibly.',
        },
      ],
    },
    steps: {
      lead: 'Small habits,',
      accent: 'real confidence.',
      items: [
        { icon: ClipboardList, title: 'Check where you are', body: 'A five-minute fitness check.' },
        { icon: BookOpen, title: 'Learn the basics', body: 'Short, practical lessons.' },
        { icon: Target, title: 'Set a goal', body: 'Something you actually want.' },
        { icon: TrendingUp, title: 'Track progress', body: 'And adjust as life changes.' },
      ],
    },
    start: startBand('build money habits that last'),
  },
}

/* ------------------------------ plan & fund ------------------------------ */

export const LOAN_DISCLAIMER =
  'Orbitaly is not a lender. Loan availability, rates, fees and timelines depend on the lender and applicant profile.'

const loanSteps = [
  { icon: Search, title: 'Explore options' },
  { icon: FileText, title: 'Submit details' },
  { icon: Layers, title: 'Lender assessment' },
  { icon: Handshake, title: 'Accept offer & complete formalities' },
]

const loanAssurance = [
  { icon: ShieldCheck, label: 'Transparent information' },
  { icon: Users, label: 'Support when needed' },
  { icon: LockKeyhole, label: 'Your choice, at every step' },
]

const loanCard = {
  title: 'Your needs. Your options.',
  items: [
    { icon: Layers, label: 'Loan amount' },
    { icon: Calendar, label: 'Repayment tenure' },
    { icon: Coins, label: 'Total borrowing cost' },
  ],
}

// Plan & Fund hub. Partner logos in the hero strip come from
// LENDING_PARTNERS, not from here — only signed lenders may appear.
export const FUND_HUB = {
  hero: {
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Plan & Fund' }],
    chip: 'Plan & Fund',
    chipIcon: Wallet,
    lead: 'Plan your education.',
    accent: 'Find the right funding.',
    sub: 'Understand the true cost, explore the right funding for your next step, and get guidance to make it happen.',
    features: [
      { icon: Layers, label: 'Multiple funding options' },
      { icon: ShieldCheck, label: 'Regulated lending partners' },
      { icon: Headphones, label: 'Guided support' },
    ],
    ctas: [
      { label: 'Check your funding gap', to: APP_URL },
      { label: 'How it works', to: '#how' },
    ],
    disclaimer: 'Subject to lender eligibility, approval and terms.',
    photoKey: 'fund-hero',
    photoAlt: 'A university student holding books and smiling',
    // Floating shortcuts over the photo.
    floating: [
      {
        icon: GraduationCap,
        title: 'Education Loan',
        body: 'Fund your studies in India or abroad',
        to: '/plan-and-fund/education-loan',
      },
      {
        icon: Plane,
        title: 'Study Abroad',
        body: 'Fund tuition, travel and living overseas',
        to: '/plan-and-fund/education-loan',
      },
      {
        icon: Calculator,
        title: 'Cost Planner',
        body: 'Know the total cost and plan better',
        to: APP_URL,
      },
    ],
  },
  options: [
    {
      icon: GraduationCap,
      tone: 'blue',
      title: 'Education Loan',
      body: 'Explore education loans through regulated bank partners.',
      to: '/plan-and-fund/education-loan',
    },
    {
      icon: Wallet,
      tone: 'sky',
      title: 'Personal Loan',
      body: "For life's planned and unexpected expenses.",
      to: '/plan-and-fund/personal-loan',
    },
    {
      icon: Plane,
      tone: 'purple',
      title: 'Study Abroad',
      body: 'Tuition, travel, visa and living costs for studying overseas.',
      to: '/plan-and-fund/education-loan',
    },
    {
      icon: BookOpen,
      tone: 'amber',
      title: 'Coaching & Skill Courses',
      body: 'Entrance coaching, certifications and upskilling programmes.',
      to: APP_URL,
    },
    {
      icon: Calculator,
      tone: 'green',
      title: 'Cost Planner',
      body: 'See the full cost of your course — not just tuition.',
      to: APP_URL,
    },
  ],
  steps: {
    lead: 'From plan',
    accent: 'to funding.',
    items: [
      { icon: Calculator, title: 'Know the real cost', body: 'Every line, not just tuition.' },
      { icon: Search, title: 'Explore options', body: 'Loans, savings and family support.' },
      { icon: FileText, title: 'Apply with support', body: 'We help you prepare.' },
      { icon: Handshake, title: 'Lender decides', body: 'Terms are the lender\'s, in writing.' },
    ],
  },
}

export const LOANS = {
  'education-loan': {
    interest: 'education-loan',
    hero: {
      crumbs: [
        { label: 'Plan & Fund', to: '/plan-and-fund' },
        { label: 'Education loans' },
      ],
      chip: 'Education Loan',
      chipIcon: GraduationCap,
      lead: 'Fund the course,',
      accent: 'and everything around it.',
      sub: 'Explore education loans for study in India or abroad — tuition, living costs, travel and the rest of the journey.',
      features: [
        { icon: Laptop, label: 'Digital application' },
        { icon: FileText, label: 'Clear loan terms' },
        { icon: Headphones, label: 'Guided support' },
      ],
      ctas: [
        { label: 'Check eligibility', to: APP_URL },
        { label: 'Know more', to: '#how' },
      ],
      disclaimer: 'Subject to lender eligibility, approval and terms.',
      photoKey: 'education-loan',
      photoAlt: 'A student with a passport and suitcase at an airport',
      card: loanCard,
    },
    uses: {
      lead: 'One loan,',
      accent: 'the whole journey.',
      items: [
        { icon: School, label: 'Tuition fees' },
        { icon: House, label: 'Living & stay' },
        { icon: Plane, label: 'Travel & visa' },
        { icon: Laptop, label: 'Laptop & books' },
        { icon: Ellipsis, label: 'Other course costs' },
      ],
    },
    steps: loanSteps,
    assurance: loanAssurance,
    apply: {
      lead: 'Start your',
      accent: 'application.',
      sub: 'Share a few details and we will help you prepare the application for our lending partner.',
      points: [
        'Education loans are offered through regulated partners such as ICICI Bank.',
        'The lender owns the underwriting, pricing and the decision.',
        'Your details reach a lender only with your consent.',
      ],
      cta: 'Check eligibility',
      ctaBody: 'Check your eligibility in the Orbitaly app and see your options before you apply.',
    },
  },

  'personal-loan': {
    interest: 'personal-loan',
    hero: {
      crumbs: [
        { label: 'Plan & Fund', to: '/plan-and-fund' },
        { label: 'Personal loans' },
      ],
      chip: 'Personal Loan',
      chipIcon: Wallet,
      lead: 'Money for your',
      accent: 'next big or small need.',
      sub: "Explore personal loans for life's planned and unexpected expenses.",
      features: [
        { icon: Laptop, label: 'Digital application' },
        { icon: FileText, label: 'Clear loan terms' },
        { icon: Headphones, label: 'Guided support' },
      ],
      ctas: [
        { label: 'Check eligibility', to: APP_URL },
        { label: 'Know more', to: '#how' },
      ],
      disclaimer: 'Subject to lender eligibility, approval and terms.',
      photoKey: 'personal-loan',
      photoAlt: 'A smiling man standing outdoors',
      card: loanCard,
    },
    uses: {
      lead: 'One loan,',
      accent: 'many possibilities.',
      items: [
        { icon: Plane, label: 'Travel' },
        { icon: House, label: 'Home improvements' },
        { icon: HeartPulse, label: 'Medical expenses' },
        { icon: Users, label: 'Family occasions' },
        { icon: Ellipsis, label: 'Other personal needs' },
      ],
    },
    steps: loanSteps,
    assurance: loanAssurance,
    apply: {
      lead: 'Explore your',
      accent: 'options.',
      sub: 'Share a few details and we will connect you with a suitable regulated lending partner.',
      points: [
        'Personal loans are provided by regulated bank and NBFC partners.',
        'The lender owns the underwriting, pricing and the decision.',
        'Your details reach a lender only with your consent.',
      ],
      cta: 'Check eligibility',
      ctaBody: 'Check your eligibility in the Orbitaly app and see your options before you apply.',
    },
  },
}

/* -------------------------------- experts -------------------------------- */

export const EXPERTS_PAGE = {
  hero: {
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Experts' }],
    chip: 'Expert Network',
    chipIcon: UserCheck,
    lead: 'The right counsellor,',
    accent: 'not just any counsellor.',
    sub: 'Two or three verified experts matched to your course, country and goal — with fees and commercial relationships shown before you book.',
    features: [
      { icon: BadgeCheck, label: 'Verified experience' },
      { icon: Eye, label: 'Fees up front' },
      { icon: Users, label: 'Compare side by side' },
    ],
    ctas: [
      { label: 'Join as a counsellor', to: '#experts' },
      { label: 'How matching works', to: '#how' },
    ],
    photoKey: 'experts',
    photoAlt: 'A counsellor talking with a student and parent',
  },
  steps: {
    lead: 'Matched,',
    accent: 'not listed.',
    items: [
      { icon: MessageCircle, title: 'Tell us your goal', body: 'Course, country, budget.' },
      { icon: Users, title: 'See 2–3 matches', body: 'With the reason for each.' },
      { icon: Eye, title: 'Compare openly', body: 'Fees and incentives disclosed.' },
      { icon: Calendar, title: 'Book when ready', body: 'No pressure, no cold calls.' },
    ],
  },
}

/* ------------------------------ institutions ----------------------------- */

export const INSTITUTIONS_PAGE = {
  hero: {
    crumbs: [{ label: 'Home', to: '/' }, { label: 'For Institutions' }],
    chip: 'For Institutions',
    chipIcon: Building2,
    lead: 'Reach students',
    accent: 'when they are deciding.',
    sub: 'Universities, colleges, lenders and employers partner with Orbitaly to meet students with real context — not cold leads.',
    features: [
      { icon: Target, label: 'Matched students' },
      { icon: ShieldCheck, label: 'Consent-based data' },
      { icon: Eye, label: 'Transparent ranking' },
    ],
    ctas: [
      { label: 'Partner with us', to: '#partner' },
      { label: 'Who we work with', to: '#who' },
    ],
    photoKey: 'institutions',
    photoAlt: 'University staff discussing plans in a campus corridor',
  },
  who: {
    lead: 'Who we',
    accent: 'work with.',
    sub: 'Every partnership is disclosed to students wherever it affects a recommendation.',
    items: [
      {
        icon: School,
        title: 'Universities & colleges',
        body: 'Meet students whose profile and goals genuinely fit your programmes.',
      },
      {
        icon: Landmark,
        title: 'Banks & NBFCs',
        body: 'Receive well-prepared applicants who understand the full cost of their plans.',
      },
      {
        icon: Briefcase,
        title: 'Employers',
        body: 'Hire interns and graduates matched on skills, with portfolios you can read.',
      },
      {
        icon: Megaphone,
        title: 'Brands',
        body: 'Offer genuinely useful student benefits, clearly labelled as partner offers.',
      },
    ],
  },
  steps: {
    lead: 'How partnerships',
    accent: 'work.',
    items: [
      { icon: MessageCircle, title: 'Start a conversation', body: 'Tell us what you offer.' },
      { icon: ClipboardList, title: 'Agree the fit', body: 'Who it suits, and how.' },
      { icon: Users, title: 'Meet matched students', body: 'Only with their consent.' },
      { icon: TrendingUp, title: 'Review together', body: 'Outcomes, not just clicks.' },
    ],
  },
  partner: {
    lead: 'Start a',
    accent: 'conversation.',
    sub: 'Tell us about your organisation and what you have in mind.',
    points: [
      'Students see every commercial relationship that affects a recommendation.',
      'Student data reaches partners only with consent.',
      'We do not sell lists.',
    ],
  },
}
