/**
 * The assistant's HTTP client. Same-origin `/api/...` (Vite proxy in development, Vercel rewrites in
 * production), so no CORS and no secrets in the browser: the model's key lives only on the server.
 *
 * The customer session from the in-chat OTP is kept in sessionStorage for this tab only. It is a 15-minute
 * access token, never refreshed here: when it expires the chat simply asks for a fresh OTP.
 */
const BASE = (import.meta.env.VITE_ASSISTANT_API_BASE_URL || '').replace(/\/+$/, '')
const SESSION_KEY = 'orbitaly.assistant.session'
const TIMEOUT_MS = 30000

export class ApiError extends Error {
  constructor(status, code, detail) {
    super(detail || code || `HTTP ${status}`)
    this.status = status
    this.code = code
    this.detail = detail
  }
}

export function loadSession() {
  try {
    const s = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null')
    return s && s.expiresAt > Date.now() + 15000 ? s : null
  } catch {
    return null
  }
}

export function saveSession(auth) {
  const session = {
    accessToken: auth.accessToken,
    expiresAt: Date.now() + (auth.expiresInSec || 900) * 1000,
    firstName: auth.customer?.firstName || null,
    maskedMobile: auth.customer?.maskedMobile || null,
  }
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session))
  } catch {
    // private mode: the session lives only as long as this page
  }
  return session
}

export function clearSession() {
  try {
    sessionStorage.removeItem(SESSION_KEY)
  } catch {
    // ignore
  }
}

async function request(method, path, body, { auth = true } = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  const headers = { Accept: 'application/json' }
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  const session = auth ? loadSession() : null
  if (session) headers.Authorization = `Bearer ${session.accessToken}`
  try {
    const res = await fetch(`${BASE}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
    })
    if (res.status === 204) return null
    const data = await res.json().catch(() => null)
    if (!res.ok) throw new ApiError(res.status, data?.code, data?.detail)
    return data
  } catch (e) {
    if (e instanceof ApiError) throw e
    throw new ApiError(0, 'NETWORK', 'Could not reach Orbitaly')
  } finally {
    clearTimeout(timer)
  }
}

export const assistantApi = {
  start: (pagePath) => request('POST', '/api/assistant/v1/conversations', { pagePath }),
  send: (id, text, pagePath) =>
    request('POST', `/api/assistant/v1/conversations/${id}/messages`, { text, pagePath }),
  link: (id) => request('POST', `/api/assistant/v1/conversations/${id}/link`, { assistantConsent: true }),
  action: (id, kind, body) => request('POST', `/api/assistant/v1/conversations/${id}/${kind}`, body ?? {}),
  feedback: (id, messageId, rating) =>
    request('POST', `/api/assistant/v1/conversations/${id}/feedback`, { messageId, rating }),
  event: (event, conversationId) =>
    request('POST', '/api/assistant/v1/events', { event, conversationId }).catch(() => null),
}

/** The normal customer sign-in (orbitaly-core identity), used by the chat's sign-in card. */
export const authApi = {
  signInConsents: () => request('GET', '/api/v1/consents/sign-in', undefined, { auth: false }),
  mobileCheck: (mobile) => request('POST', '/api/v1/auth/mobile-check', { mobile }, { auth: false }),
  sendCode: (fullName, mobile, consentTextVersionIds) =>
    request('POST', '/api/v1/auth/otp', { fullName, mobile, consentTextVersionIds }, { auth: false }),
  resend: (challengeId) => request('POST', '/api/v1/auth/otp/resend', { challengeId }, { auth: false }),
  verify: (challengeId, code) =>
    request('POST', '/api/v1/auth/otp/verify', { challengeId, code }, { auth: false }),
}
