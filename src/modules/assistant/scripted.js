/**
 * Scripted reply engine for slice A1 (and the "LLM is down" fallback mode
 * later, PRD §6.10).
 *
 * Every answer is built from copy that already ships on the site
 * (src/content/*), so nothing here claims more than the pages do: no rates,
 * no named lenders beyond "regulated partners", no document checklists we
 * haven't approved. When nothing matches, it says so and offers a person.
 *
 * A reply is { text, chips?, actions? }:
 *   text    — paragraphs split by a blank line; lines starting "- " are a list
 *   chips   — suggested follow-ups, sent as the user's next message
 *   actions — link buttons { label, href }
 */
import { APP_URL, FUNDING_GAP_URL, CONTACT_EMAIL, WHATSAPP_NUMBER } from '../../content/site'
import { LOAN_DISCLAIMER, PILLAR_PAGES, EXPERTS_PAGE } from '../../content/pages'
import { TRUST_POINTS } from '../../content/home'

const trust = (term) => TRUST_POINTS.find((t) => t.term === term)?.detail ?? ''
const pillarSub = (id) => PILLAR_PAGES[id]?.hero?.sub ?? ''

/** The human fallback (PRD §5.2): WhatsApp when a number is set, else email. */
export function contactActions() {
  const actions = []
  if (WHATSAPP_NUMBER) {
    const text = encodeURIComponent('Hi Orbitaly, I have a question.')
    actions.push({ label: 'Chat on WhatsApp', href: `https://wa.me/${WHATSAPP_NUMBER}?text=${text}` })
  }
  actions.push({ label: `Email ${CONTACT_EMAIL}`, href: `mailto:${CONTACT_EMAIL}` })
  return actions
}

const appAction = (label = 'Open the Orbitaly app') => ({ label, href: APP_URL })

// A question about the visitor's own case ("my", "I have", an amount) rather
// than how things work in general. These are the requests that will go
// through the mobile + OTP gate from slice A4 (PRD §6.4).
const PERSONAL = /\b(my|me|mine|i|i'm|im|i've|for us|our)\b|₹|\d/i

// Only the personal side of these topics is gated; the general side is
// answered. Order matters: the first match wins.
const INTENTS = [
  {
    id: 'greeting',
    test: /^(hi|hii+|hello|hey|namaste|good (morning|afternoon|evening))\b[\s!.]*$/i,
    reply: () => ({
      text: 'Hello! What would you like to know?',
      chips: ['What is Orbitaly?', 'How can you help me fund college?', 'Is my college covered?'],
    }),
  },
  {
    id: 'thanks',
    test: /^(thanks|thank you|thx|ok(ay)?|great|cool|bye|goodbye)\b/i,
    reply: () => ({ text: "You're welcome! I'm here if anything else comes up." }),
  },
  {
    id: 'human',
    test: /\b(human|person|agent|someone|somebody|counsel+or|advisor|executive|support|contact|talk to|speak to|call)\b/i,
    reply: (text) => {
      if (/\b(call me|callback|call back)\b/i.test(text)) {
        return {
          text: "Soon I'll be able to book a callback for you right here, after a quick mobile number check. Until then, our team is one message away:",
          actions: contactActions(),
        }
      }
      if (/\bcounsel+ors?\b/i.test(text) && !/\b(talk|speak|contact)\b/i.test(text)) {
        return {
          text: `${EXPERTS_PAGE?.hero?.sub ?? ''}\n\nThey help with career direction, course and country choices, and planning — and fees are shown before you book.`,
          actions: [{ label: 'Meet our experts', href: '/experts' }],
          chips: ['Talk to a person'],
        }
      }
      return {
        text: "Of course. You can reach the Orbitaly team here — we'll get back to you as soon as we can:",
        actions: contactActions(),
      }
    },
  },
  {
    id: 'status',
    test: /\b(status|track|where('s| is) my|application id|my application)\b/i,
    reply: () => ({
      text: "You can see exactly where your application stands in the Orbitaly app, on your dashboard.\n\nSoon you'll also be able to ask me here, after a quick mobile number check.",
      actions: [appAction('Open my dashboard'), ...contactActions()],
    }),
  },
  {
    id: 'apply',
    test: /\b(apply|application|start|sign ?up|register|continue|get started)\b/i,
    reply: () => ({
      text: "Great! The application happens in the Orbitaly app: you plan the full cost of your course, see your funding gap, and we help you prepare the application for our lending partner.\n\nSoon I'll be able to start it for you right here and fill in what you've told me.",
      actions: [appAction('Start in the Orbitaly app')],
      chips: ['What documents do I need?', 'How does the funding gap work?'],
    }),
  },
  {
    id: 'gap',
    test: /\b(funding gap|gap|how much (do|would|will) i need|need to borrow|loan amount|how much loan)\b/i,
    reply: (text) =>
      PERSONAL.test(text)
        ? {
            text: "I'd love to work that out with you. Soon I'll calculate your funding gap right here and save it for you, after a quick mobile number check.\n\nFor now, the Orbitaly app does it step by step — every cost line, what your family can arrange, and the gap that's left.",
            actions: [{ label: 'Check my funding gap', href: FUNDING_GAP_URL }],
            chips: ['How does the funding gap work?'],
          }
        : {
            text: "Your funding gap is what's left to arrange after everything you already have:\n\n- Add up the full cost: tuition, plus stay, food, travel, books and fees — not just tuition.\n- Take away what your family can contribute, and any confirmed scholarship.\n- What's left is the gap you could fund through a regulated lending partner.\n\nIt's an estimate, not a loan approval or offer.",
            actions: [{ label: 'Try the cost planner', href: '/plan-and-fund' }],
            chips: ['Estimate my funding gap', 'How does repayment work?'],
          },
  },
  {
    id: 'emi',
    test: /\b(emi|repay|repayment|instal+ment|tenure|interest|rate|roi|charges|fees?|cost of (the )?loan)\b/i,
    reply: () => ({
      text: `Your EMI depends on the loan amount, the interest rate and the tenure the lender offers you. Rates and fees are set by the lender, based on your profile — Orbitaly doesn't set them.\n\nThe cost planner on our Plan & Fund page shows an illustrative EMI so you can see how the numbers move.\n\n${LOAN_DISCLAIMER}`,
      actions: [{ label: 'See the cost planner', href: '/plan-and-fund' }],
      chips: ['How does the funding gap work?', 'Who gives the loan?'],
    }),
  },
  {
    id: 'institute',
    test: /\b(college|university|institute|institution|school|campus|iit|nit|iim|covered|supported)\b/i,
    reply: (text) =>
      /\b(partner|tie ?up|our (college|institute|university))\b/i.test(text)
        ? {
            text: 'Colleges, universities, schools and coaching institutes can partner with Orbitaly so their students can plan costs and find funding. The partner page has the details and an enquiry form.',
            actions: [{ label: 'Institute partnerships', href: '/institutions' }],
          }
        : {
            text: "Soon I'll be able to check your institute against our list right here. For now, you can pick your institute and course in the Orbitaly app — it shows what's available as you go.\n\nIf you can't find it, tell our team and we'll check for you.",
            actions: [appAction('Find my institute'), ...contactActions()],
          },
  },
  {
    id: 'documents',
    test: /\b(documents?|docs|papers|kyc|proof|pan|aadhaa?r)\b/i,
    reply: () => ({
      text: "The exact documents depend on the lender and your profile, so we don't want to give you a generic list. The Orbitaly app shows exactly what's needed at the documents step, one at a time.\n\nPlease don't share documents or ID numbers in this chat.",
      actions: [appAction()],
      chips: ['Talk to a person'],
    }),
  },
  {
    id: 'lender',
    test: /\b(lender|bank|nbfc|who (gives|lends|provides)|loan provider|icici)\b/i,
    reply: () => ({
      text: trust('Who lends'),
      actions: [{ label: 'Our lending partners', href: '/#lenders' }],
      chips: ['How does Orbitaly make money?'],
    }),
  },
  {
    id: 'money',
    test: /\b(make money|business model|free|charge you|commission|how do you earn)\b/i,
    reply: () => ({ text: trust('How we make money'), actions: [{ label: 'How we work', href: '/trust' }] }),
  },
  {
    id: 'approval',
    test: /\b(approv|guarantee|eligib|sanction|cibil|credit score|reject)\w*/i,
    reply: () => ({
      text: `${trust('What we will not promise')}\n\nEligibility and approval are decided by the lending partner. The Orbitaly app helps you check your options before you apply.`,
      actions: [appAction('Check my options')],
    }),
  },
  {
    id: 'privacy',
    test: /\b(privacy|data|safe|secure|consent|share my)\b/i,
    reply: () => ({
      text: trust('Your data'),
      actions: [{ label: 'Privacy policy', href: '/privacy-policy' }],
    }),
  },
  {
    id: 'pillars',
    test: /\b(learn|earn|grow|career|job|internship|budget|money habits|pillars?)\b/i,
    reply: () => ({
      text: `Learn, Earn and Grow are coming soon; they aren't live yet:\n\n- Learn: ${pillarSub('learn')}\n- Earn: ${pillarSub('earn')}\n- Grow: ${pillarSub('grow')}\n\nWhat you can use today is the funding gap check.`,
      actions: [
        { label: 'Learn', href: '/learn' },
        { label: 'Earn', href: '/earn' },
        { label: 'Grow', href: '/grow' },
      ],
    }),
  },
  {
    id: 'partner',
    test: /\b(partner|partnership|refer|referral|payout|sourcing)\b/i,
    reply: () => ({
      text: 'We work with three kinds of partners: institutes, sourcing partners who refer students, and counsellors who join our expert network. Institutes and counsellors can send an enquiry from their page; sourcing partners sign up in the partner portal.',
      actions: [
        { label: 'Institutes', href: '/institutions' },
        { label: 'Sourcing partners', href: '/sourcing-partners' },
        { label: 'Counsellors', href: '/counsellors' },
      ],
    }),
  },
  {
    id: 'abroad',
    test: /\b(abroad|overseas|foreign)\b/i,
    reply: () => ({
      text: "Our current launch focuses on funding in India, so study-abroad loans aren't part of it right now. Our team can note your interest:",
      actions: contactActions(),
    }),
  },
  {
    id: 'fund',
    test: /\b(loan|fund|funding|finance|pay for|afford|abroad|overseas|study)\b/i,
    reply: () => ({
      text: "Orbitaly helps you plan the true cost of your education and find the right funding for it:\n\n- Know the real cost — every line, not just tuition.\n- Explore options — loans, savings and family support.\n- Apply with support — we help you prepare.\n- The lender decides — terms are the lender's, in writing.",
      actions: [
        { label: 'Education loans', href: '/plan-and-fund/education-loan' },
        { label: 'Personal loans', href: '/plan-and-fund/personal-loan' },
      ],
      chips: ['Estimate my funding gap', 'Who gives the loan?'],
    }),
  },
  {
    id: 'about',
    test: /\b(orbitaly|who are you|what (do|can) you|about you|what is this)\b/i,
    reply: () => ({
      text: "Orbitaly is an education and finance app for students and parents. Today you can see the full cost of your plan, find your funding gap and explore funding through our lending partner. Learn, Earn and Grow are coming soon.\n\nI'm Orbi, Orbitaly's guide. Ask me anything about how it works.",
      chips: ['How can you help me fund college?', 'Tell me about Learn, Earn and Grow', 'How does Orbitaly make money?'],
    }),
  },
]

const FALLBACK = {
  text: "I'm not sure about that one, and I'd rather not guess. Our team can help:",
  actions: contactActions(),
  chips: ['What is Orbitaly?', 'How can you help me fund college?'],
}

export function scriptedReply(text) {
  const clean = (text || '').trim()
  if (!clean) return FALLBACK
  const intent = INTENTS.find((i) => i.test.test(clean))
  return intent ? { intent: intent.id, ...intent.reply(clean) } : { intent: 'fallback', ...FALLBACK }
}
