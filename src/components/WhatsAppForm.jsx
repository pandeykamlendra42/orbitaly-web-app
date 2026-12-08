import { useState } from 'react'
import { Check, MessageCircle, Mail } from 'lucide-react'
import { WHATSAPP_NUMBER, CONTACT_EMAIL } from '../content/site'

const inputClass =
  'w-full rounded-lg border border-rule bg-paper px-4 py-3 text-[15px] text-ink placeholder:text-ink-3 focus:border-vivid focus:outline-none focus:ring-2 focus:ring-vivid/15'

/**
 * A partner enquiry that hands off to WhatsApp: the answers become a
 * pre-filled message to the Orbitaly business number. Nothing is stored or
 * posted by the site. Without a number configured it opens an email instead.
 *
 * fields: [{ name, label, type: text|tel|email|select|textarea, required,
 *            placeholder, options }]
 */
export default function WhatsAppForm({ intro, fields, submitLabel = 'Send on WhatsApp' }) {
  const [values, setValues] = useState({})
  const [sent, setSent] = useState(false)
  const viaWhatsApp = Boolean(WHATSAPP_NUMBER)

  const set = (name) => (e) => setValues((v) => ({ ...v, [name]: e.target.value }))

  function onSubmit(e) {
    e.preventDefault()
    const lines = fields
      .filter((f) => (values[f.name] ?? '').trim())
      .map((f) => `${f.label}: ${values[f.name].trim()}`)
    const text = `${intro}\n\n${lines.join('\n')}`
    const url = viaWhatsApp
      ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
      : `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(intro)}&body=${encodeURIComponent(text)}`
    if (viaWhatsApp) window.open(url, '_blank', 'noopener')
    else window.location.href = url
    setSent(true)
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => {
        const wide = f.type === 'textarea' || f.wide
        const common = {
          id: `wa-${f.name}`,
          name: f.name,
          required: f.required,
          value: values[f.name] ?? '',
          onChange: set(f.name),
        }
        return (
          <label key={f.name} htmlFor={common.id} className={`block ${wide ? 'sm:col-span-2' : ''}`}>
            <span className="mb-1.5 block text-[13px] font-semibold text-ink-2">
              {f.label}
              {f.required && <span className="text-vivid"> *</span>}
            </span>
            {f.type === 'textarea' ? (
              <textarea {...common} rows={3} placeholder={f.placeholder} className={`${inputClass} resize-y`} />
            ) : f.type === 'select' ? (
              <select {...common} className={`${inputClass} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%235b5a6b%22 stroke-width=%222.5%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10`}>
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
                inputMode={f.type === 'tel' ? 'tel' : undefined}
                pattern={f.type === 'tel' ? '[\\d\\s+\\-\\(\\)]{10,16}' : undefined}
                className={inputClass}
              />
            )}
          </label>
        )
      })}

      <button
        type="submit"
        className={`mt-1 inline-flex items-center justify-center gap-2 rounded-lg px-7 py-3.5 text-[15px] font-semibold text-white transition-colors sm:col-span-2 ${
          viaWhatsApp ? 'bg-[#1f9d55] hover:bg-[#178246]' : 'bg-vivid hover:bg-vivid-deep'
        }`}
      >
        {viaWhatsApp ? <MessageCircle className="h-4.5 w-4.5" /> : <Mail className="h-4.5 w-4.5" />}
        {viaWhatsApp ? submitLabel : 'Send enquiry by email'}
      </button>

      {sent ? (
        <p role="status" className="flex items-start gap-2 text-[13.5px] leading-relaxed text-ink-2 sm:col-span-2">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-vivid" />
          {viaWhatsApp
            ? 'WhatsApp should have opened with your details — just press send. Nothing opened? Check your pop-up blocker and try again.'
            : 'Your email app should have opened with your details — just press send.'}
        </p>
      ) : (
        <p className="text-[12.5px] leading-relaxed text-ink-3 sm:col-span-2">
          {viaWhatsApp
            ? 'This opens WhatsApp with your answers filled in. Nothing is sent until you press send there.'
            : `This opens your email app addressed to ${CONTACT_EMAIL}. Nothing is sent until you press send.`}
        </p>
      )}
    </form>
  )
}
