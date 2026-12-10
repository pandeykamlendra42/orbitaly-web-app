/**
 * Page-aware openers (PRD §6.9). The greeting changes with where the visitor
 * opened the panel, so the first suggestions match what they were reading.
 */

const BASE = "Hi! I'm the Orbitaly Assistant. I can answer questions about Orbitaly and help you plan and fund your studies."

const BY_PAGE = [
  {
    match: (p) => p.startsWith('/plan-and-fund'),
    text: `${BASE}\n\nPlanning the cost of a course? I can explain how funding works and what comes next.`,
    chips: ['Estimate my funding gap', 'How does the funding gap work?', 'What documents do I need?'],
  },
  {
    match: (p) => p === '/learn' || p === '/earn' || p === '/grow',
    text: BASE,
    chips: ['What is Orbitaly?', 'Tell me about Learn, Earn and Grow', 'How can you help me fund college?'],
  },
  {
    match: (p) => p === '/experts',
    text: `${BASE}\n\nLooking for guidance? I can tell you how our experts work.`,
    chips: ['How do counsellors help?', 'Talk to a person', 'What is Orbitaly?'],
  },
  {
    match: (p) => ['/institutions', '/sourcing-partners', '/counsellors'].includes(p),
    text: `${BASE}\n\nInterested in partnering with Orbitaly? I can point you to the right form.`,
    chips: ['How do partnerships work?', 'Talk to a person', 'What is Orbitaly?'],
  },
]

const DEFAULT = {
  text: BASE,
  chips: ['What is Orbitaly?', 'How can you help me fund college?', 'Is my college covered?'],
}

export function greetingFor(pathname = '/') {
  const hit = BY_PAGE.find((g) => g.match(pathname)) ?? DEFAULT
  return { text: hit.text, chips: hit.chips }
}
