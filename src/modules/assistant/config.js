/**
 * Orbitaly Assistant — the floating chat widget (PRD: orbitaly-core
 * docs/Orbitaly_AI_Assistant_PRD.md, slice A1).
 *
 * A1 is the shell: launcher, panel and scripted replies written from the
 * site's own copy. A2 swaps the scripted engine for the `assistant` backend
 * (Groq behind orbitaly-core); the widget keeps the same message shape.
 */

// Front-end kill switch. On unless VITE_ASSISTANT_ENABLED=false, so a bad
// deploy can be hidden with an env change and a redeploy, no code change.
export const ASSISTANT_ENABLED = import.meta.env.VITE_ASSISTANT_ENABLED !== 'false'

// One tab, one conversation: survives navigation and reloads, gone when the
// tab closes. Never localStorage — chats shouldn't outlive the visit on a
// shared family computer.
export const STORAGE_KEY = 'orbitaly.assistant.v1'

// Keep stored history bounded so sessionStorage never fills up.
export const MAX_STORED_MESSAGES = 60
