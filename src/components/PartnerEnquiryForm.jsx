import { useState } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { API_BASE_URL, CONTACT_EMAIL } from '../content/site'

const inputClass =
  'w-full rounded-lg border border-rule bg-paper px-4 py-3 text-[15px] text-ink placeholder:text-ink-3 focus:border-vivid focus:outline-none focus:ring-2 focus:ring-vivid/15'
const selectClass = `${inputClass} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%235b5a6b%22 stroke-width=%222.5%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10`

// The API's field-error codes, in the words a visitor needs.
const ERROR_TEXT = {
  NAME_FORMAT: 'Please enter your full name.',
  MOBILE_FORMAT: 'Enter a valid 10-digit Indian mobile number.',
  EMAIL_FORMAT: 'Enter a valid email address.',
  REQUIRED: 'This is required.',
  CONSENT_REQUIRED: 'Please tick the box so we can contact you.',
}

/**
 * A partner enquiry posted to Orbitaly (POST /api/v1/partner-enquiries). The team follows up from the console.
 * Locally the site's dev server proxies /api to the API on localhost; on Vercel a rewrite sends it to UAT.
 *
 * kind: INSTITUTE | COUNSELLOR
 * fields: [{ name, label, type: text|tel|email|select|textarea, required, placeholder, options,
 *            api: 'fullName' | 'mobile' | ... | 'details.<key>' }]
 */
export default function PartnerEnquiryForm({ kind, fields, submitLabel = 'Send enquiry' }) {
  const [values, setValues] = useState({})
  const [consent, setConsent] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const [busy, setBusy] = useState(false)
  const [errors, setErrors] = useState({})
  const [failure, setFailure] = useState(null)
  const [reference, setReference] = useState(null)

  const set = (name) => (e) => {
    setValues((v) => ({ ...v, [name]: e.target.value }))
    setErrors((x) => ({ ...x, [name]: undefined }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    setFailure(null)
    const body = { kind, details: {}, contactConsent: consent, website: honeypot, sourcePage: window.location.pathname }
    for (const f of fields) {
      const value = (values[f.name] ?? '').trim()
      if (!value) continue
      if (f.api.startsWith('details.')) body.details[f.api.slice(8)] = value
      else body[f.api] = value
    }
    setBusy(true)
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/partner-enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        setReference(data.reference)
        return
      }
      if (res.status === 422 && Array.isArray(data.fieldErrors)) {
        // Map the API's field names back to this form's inputs.
        const byApi = Object.fromEntries(fields.map((f) => [f.api, f.name]))
        const next = {}
        for (const { field, code } of data.fieldErrors) {
          next[field === 'contactConsent' ? 'consent' : byApi[field] ?? field] = ERROR_TEXT[code] ?? 'Please check this.'
        }
        setErrors(next)
        return
      }
      setFailure(
        res.status === 429
          ? 'Too many enquiries from this connection. Please try again in a while.'
          : `Something went wrong on our side. Please try again, or email ${CONTACT_EMAIL}.`,
      )
    } catch {
      setFailure(`We couldn't reach Orbitaly. Check your connection and try again, or email ${CONTACT_EMAIL}.`)
    } finally {
      setBusy(false)
    }
  }

  if (reference) {
    return (
      <div role="status" className="flex flex-col items-start gap-3 py-6" data-testid="partner-enquiry-done">
        <CheckCircle2 className="h-9 w-9 text-vivid" aria-hidden />
        <h3 className="font-display text-[22px] font-semibold text-ink">Thank you — we've got your enquiry.</h3>
        <p className="text-[15px] leading-relaxed text-ink-2">
          Our partnerships team will get in touch, usually within one working day.
        </p>
        <p className="font-mono text-[13px] text-ink-3">Reference {reference}</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2" data-testid="partner-enquiry-form">
      {fields.map((f) => {
        const wide = f.type === 'textarea' || f.wide
        const error = errors[f.name]
        const common = {
          id: `pe-${f.name}`,
          name: f.name,
          required: f.required,
          value: values[f.name] ?? '',
          onChange: set(f.name),
          'aria-invalid': error ? 'true' : undefined,
          'aria-describedby': error ? `pe-${f.name}-error` : undefined,
        }
        return (
          <label key={f.name} htmlFor={common.id} className={`block ${wide ? 'sm:col-span-2' : ''}`}>
            <span className="mb-1.5 block text-[13px] font-semibold text-ink-2">
              {f.label}
              {f.required && <span className="text-vivid"> *</span>}
            </span>
            {f.type === 'textarea' ? (
              <textarea {...common} rows={3} maxLength={1000} placeholder={f.placeholder} className={`${inputClass} resize-y`} />
            ) : f.type === 'select' ? (
              <select {...common} className={selectClass}>
                <option value="" disabled>
                  Select…
                </option>
                {f.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input
                {...common}
                type={f.type}
                placeholder={f.placeholder}
                inputMode={f.type === 'tel' ? 'numeric' : undefined}
                autoComplete={f.type === 'tel' ? 'tel-national' : f.type === 'email' ? 'email' : undefined}
                className={inputClass}
              />
            )}
            {error && (
              <span id={`pe-${f.name}-error`} className="mt-1 block text-[13px] text-red-700">
                {error}
              </span>
            )}
          </label>
        )
      })}

      {/* Hidden from people; bots that fill every field give themselves away. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        aria-hidden="true"
      />

      <label className="flex cursor-pointer items-start gap-3 text-[13.5px] leading-relaxed text-ink-2 sm:col-span-2">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked)
            setErrors((x) => ({ ...x, consent: undefined }))
          }}
          className="mt-1 h-4 w-4 shrink-0 accent-[#0d2a8e]"
          data-testid="partner-enquiry-consent"
        />
        <span>
          I agree that Orbitaly may contact me by phone, WhatsApp or email about this enquiry. See our{' '}
          <a href="/privacy-policy" className="text-vivid underline">
            privacy policy
          </a>
          .
          {errors.consent && <span className="mt-1 block text-[13px] text-red-700">{errors.consent}</span>}
        </span>
      </label>

      <button
        type="submit"
        disabled={busy}
        className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-vivid px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-vivid-deep disabled:cursor-wait disabled:opacity-70 sm:col-span-2"
      >
        {busy ? <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden /> : <Send className="h-4.5 w-4.5" aria-hidden />}
        {busy ? 'Sending…' : submitLabel}
      </button>

      {failure && (
        <p role="alert" className="text-[13.5px] leading-relaxed text-red-700 sm:col-span-2">
          {failure}
        </p>
      )}
    </form>
  )
}
