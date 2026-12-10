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
  HandCoins,
  IndianRupee,
  Network,
  Percent,
  Clock,
  UserPlus,
  Share2,
} from 'lucide-react'
import { APP_URL, FUNDING_GAP_URL, PARTNER_SIGNIN_URL, PARTNER_SIGNUP_URL } from './site'

/* ------------------------------ homepage --------------------------------- */

export const HOME_HERO = {
  eyebrow: 'Learn · Earn · Grow',
  lead: 'Your future is bigger than one decision.',
  accent: 'Find your next move.',
  sub: 'Explore courses and institutions in India and abroad. Plan education costs, prepare for work and build financial confidence.',
  ctas: [
    { label: 'Check your funding gap', to: FUNDING_GAP_URL },
    { label: 'See the journey', to: '/#journey' },
  ],
  tagline: 'Human-powered AI. One connected journey.',
}

// The journey stations. Each drives a homepage journey card, a hero carousel
// card and (through site.js) the nav. `photo` is a key for lib/photos.js.
const STATION = {
  learn: {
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
  fund: {
    id: 'fund',
    tag: 'Plan & Fund',
    icon: Wallet,
    title: 'Make a practical plan',
    sub: 'Discover the complete education cost & identify the funding gap to close with available funding options',
    heroTitle: 'Know the real cost, then fund it.',
    heroSub: 'Education loans and cost planning.',
    to: '/plan-and-fund',
    photo: 'plan-fund',
  },
  'personal-loan': {
    id: 'personal-loan',
    tag: 'Personal Loan',
    icon: HandCoins,
    title: 'Funds for what comes next',
    sub: 'Medical emergency, travel, marriage expenses, vacation, home renovation and more',
    heroTitle: 'Money for the big and small things.',
    heroSub: 'Personal loans from regulated lenders.',
    to: '/plan-and-fund/personal-loan',
    photo: 'personal-loan',
  },
  earn: {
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
  grow: {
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
}

// "One journey. Your next step." cards, in journey order.
export const JOURNEY = ['learn', 'fund', 'personal-loan', 'earn', 'grow'].map((k) => STATION[k])

// The homepage hero carousel leads with personal loans.
export const HERO_CARDS = ['personal-loan', 'learn', 'fund', 'earn', 'grow'].map((k) => STATION[k])

/* --------------------------- learn / earn / grow ------------------------- */

const startBand = (what) => ({
  lead: 'Start your',
  accent: 'journey.',
  sub: `Open Orbitaly, tell us where you are, and ${what}.`,
  ctaBody: 'It takes a few minutes and you can pick up where you left off.',
})

// `soon` is the dialog behind "Get started" until each product is live. To launch
// one, give its hero CTA a `to` and drop the onClick on AppCta in PillarPage.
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
        { label: 'Get started' },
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
    soon: {
      title: 'Your study path is taking shape.',
      body: 'We’re busy mapping careers, courses and campuses into one clear route. Learn isn’t live just yet, but our team is actively building it.',
    },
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
        { label: 'Get started' },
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
    soon: {
      title: 'Your first big break is being built.',
      body: 'We’re wiring up the link between what you can do and who needs it. Earn isn’t live just yet, but our team is actively building it.',
    },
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
        { label: 'Get started' },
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
    soon: {
      title: 'Good things take time to grow.',
      body: 'We’re planting the tools for better saving, smarter credit and bigger goals. Grow isn’t live just yet, but our team is actively building it.',
    },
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
      { label: 'Check your funding gap', to: FUNDING_GAP_URL },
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
      photoAlt: 'A young woman holding up the keys to her new home among moving boxes',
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
      { label: 'Join as a counsellor', to: '/counsellors' },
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

/* ------------------------------- partners -------------------------------- */

// Shared enquiry fields.
const F = {
  name: { name: 'name', label: 'Your name', type: 'text', required: true, api: 'fullName' },
  mobile: { name: 'mobile', label: 'Mobile', type: 'tel', required: true, placeholder: '10-digit mobile', api: 'mobile' },
  email: { name: 'email', label: 'Email', type: 'email', api: 'email' },
  city: { name: 'city', label: 'City', type: 'text', required: true, api: 'city' },
  message: { name: 'message', label: 'Anything else we should know?', type: 'textarea', api: 'message' },
}

const PARTNER_POINTS = [
  'A short call to understand how you work — no obligation.',
  'Terms agreed in writing before anything goes live.',
  'Student data is shared only with the student’s consent. We never sell lists.',
]

// /institutions, /sourcing-partners, /counsellors — all rendered by PartnerPage.
export const PARTNER_PAGES = {
  institutions: {
    hero: {
      crumbs: [{ label: 'Home', to: '/' }, { label: 'Partners' }, { label: 'Institute partners' }],
      chip: 'Institute partners',
      chipIcon: Building2,
      lead: 'Help your students',
      accent: 'start, and fund, their next step.',
      sub: 'Colleges, universities, schools, coaching and vocational training institutes tie up with Orbitaly so their students can plan the full cost, find funding through regulated lenders and get guidance — without your team running it.',
      features: [
        { icon: Wallet, label: 'Fee funding for your students' },
        { icon: Users, label: 'Dedicated partner manager' },
        { icon: ShieldCheck, label: 'Consent-based data' },
      ],
      ctas: [
        { label: 'Enquire about a tie-up', to: '#enquire' },
        { label: 'How the tie-up works', to: '#how' },
      ],
      photoKey: 'institutions',
      photoAlt: 'University staff discussing plans in a campus corridor',
    },
    who: {
      lead: 'Who we',
      accent: 'partner with.',
      sub: 'One tie-up, set up around how your institution already admits and supports students.',
      items: [
        { icon: Landmark, title: 'Colleges & universities', body: 'UG, PG and professional programmes, in India and abroad.' },
        { icon: School, title: 'Schools', body: 'Help families plan for Class 11–12 and the move to college early.' },
        { icon: BookOpen, title: 'Coaching institutes', body: 'Entrance, test-prep and skill courses that families pay for upfront.' },
        { icon: Laptop, title: 'Vocational training institutes', body: 'Job-ready courses such as computer programming, CAD/CAM, AutoCAD, beautician and air hostess training.' },
      ],
    },
    benefits: {
      lead: 'What your',
      accent: 'institution gets.',
      items: [
        { icon: Coins, title: 'Fewer fee drop-offs', body: 'Students who can’t pay upfront see their funding options at the point of admission, not after they’ve walked away.' },
        { icon: Calculator, title: 'Clear cost planning', body: 'Families see the full cost — fees, stay, travel, devices — and the gap, before they commit.' },
        { icon: Handshake, title: 'Regulated lending partners', body: 'Loans are decided and disbursed by regulated banks and NBFCs. Orbitaly is not a lender.' },
        { icon: Headphones, title: 'One point of contact', body: 'A partner manager for your admissions team, plus help for students who get stuck.' },
        { icon: Megaphone, title: 'Co-branded material', body: 'Campus sessions, brochures and a link your team can share with applicants.' },
        { icon: TrendingUp, title: 'Regular reporting', body: 'Enquiries, applications and disbursals for your students, reviewed together.' },
      ],
    },
    steps: {
      lead: 'How the',
      accent: 'tie-up works.',
      items: [
        { icon: MessageCircle, title: 'Send an enquiry', body: 'We call you back to understand your courses and fees.' },
        { icon: FileText, title: 'Sign the agreement', body: 'Scope, branding and data terms, in writing.' },
        { icon: Megaphone, title: 'Go live', body: 'Your link, campus sessions and counsellor briefing.' },
        { icon: TrendingUp, title: 'Review together', body: 'Monthly look at what is working for your students.' },
      ],
    },
    enquiry: {
      lead: 'Enquire about',
      accent: 'a tie-up.',
      sub: 'Share a few details and we will get back to you, usually within one working day.',
      points: PARTNER_POINTS,
      kind: 'INSTITUTE',
      submitLabel: 'Send enquiry',
      fields: [
        F.name,
        { name: 'role', label: 'Your role', type: 'text', placeholder: 'e.g. Admissions head', api: 'role' },
        { name: 'institution', label: 'Institution name', type: 'text', required: true, api: 'organisation' },
        {
          name: 'type',
          label: 'Institution type',
          type: 'select',
          required: true,
          api: 'category',
          options: ['College / university', 'School', 'Coaching institute', 'Vocational training institute', 'Other'],
        },
        F.mobile,
        F.city,
        { name: 'students', label: 'Students per year (approx.)', type: 'text', api: 'details.studentsPerYear' },
        F.email,
        F.message,
      ],
    },
  },

  sourcing: {
    hero: {
      crumbs: [{ label: 'Home', to: '/' }, { label: 'Partners' }, { label: 'Sourcing partners' }],
      chip: 'Sourcing partners',
      chipIcon: Network,
      lead: 'Refer students.',
      accent: 'Earn on every disbursal.',
      sub: 'Education consultants, loan agents and DSAs, and anyone who works with students can refer them to Orbitaly for education and personal loans. We handle the process with our lending partners; you earn a payout when the loan is disbursed.',
      features: [
        { icon: IndianRupee, label: 'Payout on disbursal' },
        { icon: Eye, label: 'Track every referral' },
        { icon: Clock, label: 'Quick onboarding' },
      ],
      ctas: [
        { label: 'Become a sourcing partner', to: PARTNER_SIGNUP_URL },
        { label: 'How it works', to: '#how' },
      ],
      photoKey: 'sourcing',
      photoAlt: 'An education consultant reviewing a loan application with a student',
    },
    who: {
      lead: 'Who can',
      accent: 'join.',
      sub: 'If students already come to you for advice, you can help them get funded.',
      items: [
        { icon: Compass, title: 'Education consultants', body: 'Admissions and study-abroad consultants whose students need funding.' },
        { icon: Landmark, title: 'DSAs & loan agents', body: 'Add education and student-focused personal loans to what you offer.' },
        { icon: BookOpen, title: 'Coaching & school staff', body: 'Counsellors and staff who guide students and parents on next steps.' },
        { icon: UserPlus, title: 'Independent referrers', body: 'Alumni, community leaders and freelancers with a student network.' },
      ],
    },
    benefits: {
      lead: 'Why partner',
      accent: 'with Orbitaly.',
      items: [
        { icon: Percent, title: 'Clear, written payouts', body: 'Your payout structure is agreed in writing at onboarding, paid on successful disbursal.' },
        { icon: Layers, title: 'More than one product', body: 'Education loans, personal loans and cost planning — one referral covers the student’s whole need.' },
        { icon: Handshake, title: 'Regulated lenders', body: 'Applications go to regulated banks and NBFCs. Approval and terms are always the lender’s decision.' },
        { icon: Eye, title: 'Status at every step', body: 'Know where each referral stands — from documents to disbursal.' },
        { icon: Headphones, title: 'Support for your students', body: 'Our team handles documents and lender follow-ups, so you don’t chase paperwork.' },
        { icon: Share2, title: 'Easy to share', body: 'A personal referral link and simple material to share with students and parents.' },
      ],
    },
    steps: {
      lead: 'How the',
      accent: 'tie-up works.',
      items: [
        { icon: UserPlus, title: 'Sign up', body: 'Your mobile number and a one-time code.' },
        { icon: BadgeCheck, title: 'Get onboarded', body: 'Business and bank details, KYC, and your referral link once approved.' },
        { icon: Share2, title: 'Refer students', body: 'Share your link or send leads to your manager.' },
        { icon: IndianRupee, title: 'Earn on disbursal', body: 'Payout as per your agreement.' },
      ],
      note: 'Payouts are made only on loans actually disbursed by a lending partner. Orbitaly never charges students for a referral.',
    },
    enquiry: {
      lead: 'Become a',
      accent: 'sourcing partner.',
      sub: 'Sign up in the Orbitaly partner portal in a few minutes. Our partnerships team reviews your details and activates your referral link.',
      points: [
        'Sign up with your mobile number — no paperwork to start.',
        'Add your business and bank details and KYC documents in the portal.',
        'Once approved, share your referral link and track every student.',
      ],
      signup: {
        title: 'Start in the partner portal',
        body: 'Sign up with your mobile number and a one-time code, then complete your profile.',
        label: 'Sign up as a sourcing partner',
        url: PARTNER_SIGNUP_URL,
        signInLabel: 'Already a partner? Sign in',
        signInUrl: PARTNER_SIGNIN_URL,
      },
    },
  },

  counsellors: {
    hero: {
      crumbs: [{ label: 'Home', to: '/' }, { label: 'Partners' }, { label: 'Counsellors' }],
      chip: 'Counsellors',
      chipIcon: UserCheck,
      lead: 'Meet students who',
      accent: 'match what you do.',
      sub: 'Career, admissions and study-abroad counsellors join the Orbitaly expert network to be matched with students by course, country and goal — with their context, not cold leads.',
      features: [
        { icon: Target, label: 'Matched students' },
        { icon: BadgeCheck, label: 'Verified profile' },
        { icon: Calendar, label: 'Your hours, your fees' },
      ],
      ctas: [
        { label: 'Join the network', to: '#enquire' },
        { label: 'How it works', to: '#how' },
      ],
      photoKey: 'counsellors',
      photoAlt: 'A counsellor on a video call with a student',
    },
    who: {
      lead: 'Who we',
      accent: 'look for.',
      sub: 'Experienced counsellors who put the student’s fit ahead of a commission.',
      items: [
        { icon: Compass, title: 'Career counsellors', body: 'Stream, course and career choices for school and college students.' },
        { icon: Globe, title: 'Study-abroad specialists', body: 'Country, university and visa guidance for overseas plans.' },
        { icon: GraduationCap, title: 'Admissions experts', body: 'Applications, entrances and shortlists for Indian institutions.' },
        { icon: Briefcase, title: 'Mentors & coaches', body: 'Skills, internships and first-job guidance for graduates.' },
      ],
    },
    benefits: {
      lead: 'What you',
      accent: 'get.',
      items: [
        { icon: Target, title: 'Students who fit', body: 'Matched on course, country, budget and goal — and you see their context before the first call.' },
        { icon: BadgeCheck, title: 'A verified profile', body: 'Your experience and specialisation shown to students, with a verified badge.' },
        { icon: Calendar, title: 'You set the terms', body: 'Choose your hours and your fees. Fees are shown to students before they book.' },
        { icon: Wallet, title: 'Funding, handled', body: 'When a plan needs a loan, Orbitaly and its lending partners take it from there.' },
        { icon: Laptop, title: 'Simple tools', body: 'Bookings, student notes and follow-ups in one place.' },
        { icon: ShieldCheck, title: 'Transparent by design', body: 'Any commercial relationship that affects a recommendation is disclosed to the student.' },
      ],
    },
    steps: {
      lead: 'How the',
      accent: 'tie-up works.',
      items: [
        { icon: MessageCircle, title: 'Send an enquiry', body: 'Tell us your specialisation.' },
        { icon: BadgeCheck, title: 'Get verified', body: 'A short call and credential check.' },
        { icon: UserCheck, title: 'Go live', body: 'Your profile, fees and availability.' },
        { icon: Users, title: 'Meet matched students', body: 'Sessions booked on your terms.' },
      ],
    },
    enquiry: {
      lead: 'Join the',
      accent: 'expert network.',
      sub: 'Share a few details and we will get back to you to set up a short verification call.',
      points: PARTNER_POINTS,
      kind: 'COUNSELLOR',
      submitLabel: 'Send enquiry',
      fields: [
        F.name,
        F.mobile,
        {
          name: 'specialisation',
          label: 'Specialisation',
          type: 'select',
          required: true,
          api: 'category',
          options: ['Career counselling', 'Study abroad', 'Indian admissions', 'Skills & jobs mentoring', 'Other'],
        },
        {
          name: 'experience',
          label: 'Years of experience',
          type: 'select',
          api: 'details.experience',
          options: ['Under 2', '2–5', '5–10', '10+'],
        },
        { name: 'organisation', label: 'Organisation (if any)', type: 'text', api: 'organisation' },
        F.city,
        F.message,
      ],
    },
  },
}
