/**
 * About page copy, as data — same pattern as home.js.
 *
 * Team names, roles and "previously" lines come from the investor deck's team
 * slide. Keep them in step with it; don't embellish here.
 */

export const ABOUT_HERO = {
  eyebrow: 'About Orbitaly',
  headline: 'Helping students find the next step,',
  headlineAccent: 'and fund it.',
  body: 'Students in India make some of the biggest decisions of their lives — what to study, where, and how to pay for it — with scattered advice and very little honest information. Orbitaly brings those decisions into one place: learn what fits you, earn from what you can do, and grow into what you want to become.',
}

export const WHY = {
  title: 'Why we exist',
  points: [
    {
      term: 'Too many options',
      detail:
        'Courses, colleges, countries, careers. More choice has not made the choice easier — it has made the next step harder to see.',
    },
    {
      term: 'The real cost is hidden',
      detail:
        'Tuition is the number everyone quotes. It is rarely more than half of what an education actually costs once living, travel and everything else is counted.',
    },
    {
      term: 'Advice is fragmented',
      detail:
        'Counsellors, lenders, universities and employers each see one slice, and many are paid by someone other than the student. Nobody looks at the whole journey.',
    },
  ],
}

export const WHAT_WE_DO = {
  title: 'What we do',
  pillars: [
    { tag: 'Learn', body: 'Understand yourself before you pick a path.', href: '/#learn' },
    { tag: 'Earn', body: 'Turn what you can do into work.', href: '/#earn' },
    { tag: 'Grow', body: 'Build financial confidence early.', href: '/#grow' },
    { tag: 'Plan & Fund', body: 'Work out the real cost, then how to pay for it.', href: '/#fund' },
  ],
  note: 'Orbitaly is not a lender. Where a student needs credit, it is provided by regulated bank or NBFC partners, and we say so plainly.',
}

// `photo` is the filename stem in src/assets/team/ (any of jpg, jpeg, png,
// webp). Until the file exists the card shows initials instead.
// `photoPosition` is the CSS object-position that keeps the face centred in
// the circular crop.
export const TEAM = {
  title: 'The team built to execute',
  lede: 'Deep lending expertise meets AI-native product and platform engineering.',
  // Shown as a highlighted banner; parts with `mark` are picked out in cyan.
  proof: [
    { text: 'The same team that built the ' },
    { text: 'best digital onboarding experience at Flyhi Finance', mark: true },
    { text: ' and has operated in the education finance sector ' },
    { text: 'since 2021', mark: true },
    { text: '.' },
  ],
  members: [
    {
      name: 'Brajesh Pranami',
      role: 'Co-founder & CEO',
      previously: ['GE Capital', 'Standard Chartered', 'Centurion Bank of Punjab', 'Destimoney'],
      photo: 'Brijesh Parnami',
      photoPosition: '50% 30%',
    },
    {
      name: 'Mohammad Asif Ansari',
      role: 'Co-founder & System Architect',
      previously: ['Wipro', 'IBM', 'TCS', 'Cognizant'],
      photo: 'Profile Photo- Mohammed Asif',
      photoPosition: '78% 35%',
    },
    {
      name: 'Vardhaman Kothari',
      role: 'Co-founder & Product Developer',
      previously: ['Citi', 'Niro', 'Reliance Jio', 'Digikredit Finance', 'NCR'],
      photo: 'Profile - Vardhaman',
      photoPosition: '50% 25%',
    },
    {
      name: 'Kamlendra Pandey',
      role: 'Co-founder & Product Designer',
      previously: ['Encora', 'Niro Money', 'Amplus Solar', 'BigStep Technologies'],
      photo: 'Profile - Kamlendar',
      photoPosition: '50% 30%',
    }
  ],
  closing:
    'A balanced founding team spanning regulated lending, enterprise technology, product engineering and market execution.',
}

export const VALUES = {
  title: 'What we stand for',
  items: [
    {
      term: 'Transparency',
      detail: 'We show how Orbitaly works and how it makes money.',
      link: { label: 'Trust & disclosures', to: '/trust' },
    },
    {
      term: 'Student first',
      detail: 'Recommendations are built around the student, not around whichever partner pays most.',
    },
    {
      term: 'Privacy by default',
      detail: 'We collect what a journey needs and nothing more, and you can ask us to remove it.',
      link: { label: 'Privacy policy', to: '/privacy-policy' },
    },
    {
      term: 'Honest numbers',
      detail: 'Illustrations are labelled as illustrations. We do not dress up estimates as quotes.',
    },
  ],
}
