import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, Pencil } from 'lucide-react'
import { ApiError, authApi } from './api'
import { inr, lowerFirst, parseRupees } from './format'

/**
 * Structured blocks inside assistant replies (PRD §7.1). Every consequential step -- verifying a mobile,
 * booking a call, starting an application, opening the app -- happens only when the customer presses a button
 * here, never because the model said so.
 */
export function Card({ card, ctx }) {
  switch (card.type) {
    case 'SIGN_IN':
      return <SignInCard data={card.data} ctx={ctx} />
    case 'FUNDING_GAP':
      return <FundingGapCard data={card.data} ctx={ctx} />
    case 'INSTITUTES':
      return <InstitutesCard data={card.data} ctx={ctx} />
    case 'CALLBACK_FORM':
      return <CallbackFormCard data={card.data} ctx={ctx} />
    case 'CALLBACK_DONE':
      return <CallbackDoneCard data={card.data} />
    case 'DRAFT_CONFIRM':
      return <DraftConfirmCard data={card.data} ctx={ctx} />
    case 'HANDOFF':
      return <HandoffCard data={card.data} ctx={ctx} />
    case 'APPLICATIONS':
      return <ApplicationsCard data={card.data} ctx={ctx} />
    default:
      return null
  }
}

const shell = 'w-full rounded-xl border border-rule bg-paper p-3.5 text-[14px] text-ink'
const primary =
  'inline-flex items-center justify-center gap-1.5 rounded-lg bg-brand px-3.5 py-2 text-[14px] font-semibold text-white transition hover:bg-brand-deep disabled:cursor-not-allowed disabled:bg-paper-3 disabled:text-ink-3'
const secondary =
  'inline-flex items-center justify-center gap-1.5 rounded-lg border border-rule bg-paper px-3 py-2 text-[13px] font-semibold text-brand transition hover:border-brand'
const field =
  'w-full rounded-lg border border-rule bg-paper px-3 py-2 text-[15px] text-ink outline-none focus:border-brand focus:ring-1 focus:ring-brand'
const label = 'mb-1 block text-[12px] font-medium text-ink-2'

function errorText(e, fallback = 'Something went wrong. Please try again.') {
  if (e instanceof ApiError) {
    if (e.code === 'NETWORK') return "Couldn't reach Orbitaly. Check your connection and try again."
    if (e.detail) return e.detail
  }
  return fallback
}

function ErrorLine({ text }) {
  if (!text) return null
  return (
    <p role="alert" className="mt-2 text-[13px] text-red-700">
      {text}
    </p>
  )
}

/* -------------------------------- sign-in -------------------------------- */

const MOBILE = /^[6-9]\d{9}$/
const cleanMobile = (v) => v.replace(/\D/g, '').replace(/^(91|0)(?=[6-9]\d{9}$)/, '')

/** Mobile + OTP inside the chat (PRD §6.4). The number and code go to identity's API, never to the model. */
function SignInCard({ data, ctx }) {
  const [step, setStep] = useState(ctx.session ? 'done' : 'mobile')
  const [mobile, setMobile] = useState('')
  const [name, setName] = useState('')
  const [returning, setReturning] = useState(false)
  const [texts, setTexts] = useState([])
  const [consented, setConsented] = useState([])
  const [ticks, setTicks] = useState({})
  const [challenge, setChallenge] = useState(null)
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)

  const assistantConsent = data?.consentBody || ctx.consent?.body
  const required = texts.filter((t) => t.required)
  const toShow = required.filter((t) => !consented.includes(t.textVersionId))

  const run = async (fn) => {
    setBusy(true)
    setError(null)
    try {
      await fn()
    } catch (e) {
      setError(errorText(e))
    } finally {
      setBusy(false)
    }
  }

  const checkMobile = (e) => {
    e.preventDefault()
    const m = cleanMobile(mobile)
    if (!MOBILE.test(m)) {
      setError('Enter a valid 10-digit mobile number.')
      return
    }
    run(async () => {
      const [check, consents] = await Promise.all([authApi.mobileCheck(m), authApi.signInConsents()])
      setMobile(m)
      setReturning(check.isReturning)
      setConsented(check.consentedTextVersionIds || [])
      setTexts(consents || [])
      setStep('details')
    })
  }

  const sendCode = (e) => {
    e.preventDefault()
    if (!returning && name.trim().length < 2) {
      setError('Please enter your full name.')
      return
    }
    if (toShow.some((t) => !ticks[t.textVersionId]) || !ticks.assistant) {
      setError('Please tick the boxes above to continue.')
      return
    }
    run(async () => {
      const sent = await authApi.sendCode(
        returning ? '' : name.trim(),
        mobile,
        required.map((t) => t.textVersionId),
      )
      setChallenge({ ...sent, resendAt: Date.now() + sent.resendAvailableInSec * 1000 })
      setStep('code')
    })
  }

  const verify = (value) =>
    run(async () => {
      const auth = await authApi.verify(challenge.challengeId, value)
      setStep('done')
      await ctx.completeSignIn(auth)
    }).finally(() => setCode(''))

  const resend = () =>
    run(async () => {
      const sent = await authApi.resend(challenge.challengeId)
      setChallenge({ ...sent, resendAt: Date.now() + sent.resendAvailableInSec * 1000 })
    })

  if (step === 'done') {
    return (
      <div className={`${shell} flex items-center gap-2`} data-testid="assistant-signin-done">
        <CheckCircle2 className="h-5 w-5 text-state-live" aria-hidden />
        <span>Mobile verified{ctx.session?.maskedMobile ? ` · ${ctx.session.maskedMobile}` : ''}</span>
      </div>
    )
  }

  return (
    <div className={shell} data-testid="assistant-signin">
      {step === 'mobile' && (
        <form onSubmit={checkMobile} noValidate>
          <label htmlFor="assistant-mobile" className={label}>
            Mobile number
          </label>
          <div className="flex gap-2">
            <span className="flex items-center rounded-lg border border-rule bg-paper-2 px-2.5 text-[15px] text-ink-2">
              +91
            </span>
            <input
              id="assistant-mobile"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={14}
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className={field}
              placeholder="10-digit mobile"
              data-testid="assistant-mobile"
            />
          </div>
          <button type="submit" disabled={busy} className={`${primary} mt-3 w-full`}>
            {busy ? 'Checking…' : 'Continue'}
          </button>
          <p className="mt-2 text-[12px] text-ink-3">We'll send a one-time code by SMS. Never share it in the chat.</p>
        </form>
      )}

      {step === 'details' && (
        <form onSubmit={sendCode} noValidate>
          <p className="mb-2 text-[13px] text-ink-2">+91 {mobile}</p>
          {!returning && (
            <div className="mb-3">
              <label htmlFor="assistant-name" className={label}>
                Full name
              </label>
              <input
                id="assistant-name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={field}
                data-testid="assistant-name"
              />
            </div>
          )}
          <div className="space-y-2">
            {toShow.map((t) => (
              <Tick
                key={t.textVersionId}
                checked={!!ticks[t.textVersionId]}
                onChange={(v) => setTicks((s) => ({ ...s, [t.textVersionId]: v }))}
                text={t.body}
              />
            ))}
            <Tick
              checked={!!ticks.assistant}
              onChange={(v) => setTicks((s) => ({ ...s, assistant: v }))}
              text={assistantConsent || 'I agree that Orbitaly may save this chat to help with my application.'}
              testId="assistant-consent"
            />
          </div>
          <button type="submit" disabled={busy} className={`${primary} mt-3 w-full`} data-testid="assistant-send-code">
            {busy ? 'Sending…' : 'Send code'}
          </button>
          <button type="button" onClick={() => setStep('mobile')} className="mt-2 text-[12px] text-brand underline">
            Change number
          </button>
        </form>
      )}

      {step === 'code' && (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (code.length === 6) verify(code)
          }}
          noValidate
        >
          <label htmlFor="assistant-otp" className={label}>
            Enter the 6-digit code sent to {challenge?.maskedMobile || `+91 ${mobile}`}
          </label>
          <input
            id="assistant-otp"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={code}
            onChange={(e) => {
              const v = e.target.value.replace(/\D/g, '').slice(0, 6)
              setCode(v)
              setError(null)
              if (v.length === 6 && !busy) verify(v)
            }}
            className={`${field} tracking-[0.4em]`}
            data-testid="assistant-otp"
          />
          <button type="submit" disabled={busy || code.length !== 6} className={`${primary} mt-3 w-full`}>
            {busy ? 'Verifying…' : 'Verify'}
          </button>
          <div className="mt-2 flex justify-between text-[12px]">
            <ResendLink at={challenge?.resendAt} onResend={resend} disabled={busy} />
            <button type="button" onClick={() => setStep('mobile')} className="text-brand underline">
              Change number
            </button>
          </div>
        </form>
      )}
      <ErrorLine text={error} />
    </div>
  )
}

function Tick({ checked, onChange, text, testId }) {
  return (
    <label className="flex cursor-pointer items-start gap-2 text-[12.5px] leading-snug text-ink-2">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 accent-[#0d2a8e]"
        data-testid={testId}
      />
      <span>{text}</span>
    </label>
  )
}

function ResendLink({ at, onResend, disabled }) {
  const [, force] = useState(0)
  const left = Math.max(0, Math.ceil(((at || 0) - Date.now()) / 1000))
  if (left > 0) {
    setTimeout(() => force((n) => n + 1), 1000)
    return <span className="text-ink-3">Resend in {left}s</span>
  }
  return (
    <button type="button" onClick={onResend} disabled={disabled} className="text-brand underline">
      Resend code
    </button>
  )
}

/* ------------------------------ funding gap ------------------------------ */

function FundingGapCard({ data, ctx }) {
  const [editing, setEditing] = useState(false)
  const covered = data.gapPaise === 0
  const rows = [
    ['Total cost', data.totalCostPaise],
    ['Family contribution', data.familyPaise],
    data.scholarshipPaise > 0 && ['Scholarship', data.scholarshipPaise],
    data.otherPaise > 0 && ['Other funding', data.otherPaise],
  ].filter(Boolean)

  if (editing) {
    return <GapForm data={data} ctx={ctx} onDone={() => setEditing(false)} />
  }
  return (
    <div className={shell} data-testid="assistant-gap-card">
      <dl className="space-y-1">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3">
            <dt className="text-ink-2">{k}</dt>
            <dd className="font-mono">{inr(v)}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 rounded-lg bg-vivid-wash px-3 py-2.5">
        <p className="text-[12px] font-medium tracking-wide text-ink-2 uppercase">
          {covered ? 'Your costs are covered' : 'Estimated funding gap'}
        </p>
        <p className="font-mono text-[22px] font-semibold text-brand" data-testid="assistant-gap-amount">
          {inr(data.gapPaise)}
        </p>
      </div>
      {data.estimates?.length > 0 && (
        <div className="mt-3">
          <p className="mb-1 text-[12px] font-medium text-ink-2">
            Indicative EMI{data.emiForPaise !== data.gapPaise ? ` on ${inr(data.emiForPaise)}` : ''}
          </p>
          <ul className="space-y-1">
            {data.estimates.map((e) => (
              <li key={e.tenureMonths} className="flex justify-between">
                <span className="text-ink-2">{formatTenure(e.tenureMonths)}</span>
                <span className="font-mono">≈ {inr(e.displayEmiPaise)}/mo</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="mt-3 text-[11.5px] leading-snug text-ink-3">{data.disclaimer}</p>
      <button type="button" onClick={() => setEditing(true)} className={`${secondary} mt-2`}>
        <Pencil className="h-3.5 w-3.5" aria-hidden /> Edit figures
      </button>
    </div>
  )
}

const formatTenure = (months) => (months % 12 === 0 ? `${months / 12} years` : `${months} months`)
const rupeesOf = (paise) => (paise ? String(Math.round(paise / 100)) : '')

function GapForm({ data, ctx, onDone }) {
  const [values, setValues] = useState({
    total: rupeesOf(data.totalCostPaise),
    family: rupeesOf(data.familyPaise),
    scholarship: rupeesOf(data.scholarshipPaise),
  })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    const total = parseRupees(values.total)
    const family = values.family ? parseRupees(values.family) : 0
    const scholarship = values.scholarship ? parseRupees(values.scholarship) : 0
    if (!total || family == null || scholarship == null) {
      setError('Enter amounts like 800000 or 8 lakh.')
      return
    }
    setBusy(true)
    setError(null)
    try {
      await ctx.action('funding-gap', {
        totalCostRupees: total,
        familyRupees: family,
        scholarshipRupees: scholarship,
        otherRupees: Math.round((data.otherPaise || 0) / 100),
      })
      onDone()
    } catch (err) {
      setError(errorText(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className={shell} onSubmit={submit} noValidate>
      {[
        ['total', 'Total cost of the course'],
        ['family', 'Family contribution'],
        ['scholarship', 'Scholarship (if any)'],
      ].map(([k, l]) => (
        <div key={k} className="mb-2">
          <label htmlFor={`gap-${k}`} className={label}>
            {l}
          </label>
          <input id={`gap-${k}`} value={values[k]} onChange={set(k)} className={field} placeholder="e.g. 8 lakh" />
        </div>
      ))}
      <div className="flex gap-2">
        <button type="submit" disabled={busy} className={primary}>
          {busy ? 'Working it out…' : 'Recalculate'}
        </button>
        <button type="button" onClick={onDone} className={secondary}>
          Cancel
        </button>
      </div>
      <ErrorLine text={error} />
    </form>
  )
}

/* ------------------------------- institutes ------------------------------ */

function InstitutesCard({ data, ctx }) {
  return (
    <div className={shell}>
      <p className="mb-2 text-[12px] font-medium text-ink-2">In Orbitaly's list — tap yours:</p>
      <div className="flex flex-col gap-1.5">
        {data.items.map((i) => (
          <button
            key={i.id}
            type="button"
            onClick={() => ctx.send(`My institute is ${i.name}${i.city ? `, ${i.city}` : ''}`)}
            className="rounded-lg border border-rule px-3 py-2 text-left transition hover:border-brand hover:bg-vivid-wash"
          >
            <span className="block font-medium">{i.name}</span>
            {i.city && <span className="block text-[12px] text-ink-3">{i.city}</span>}
          </button>
        ))}
      </div>
    </div>
  )
}

/* -------------------------------- callback ------------------------------- */

function CallbackFormCard({ data, ctx }) {
  const [slot, setSlot] = useState(data.slots?.[0] ?? '')
  const [note, setNote] = useState(data.note ?? '')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState(null)

  if (done) return null
  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      await ctx.action('callback', { slot, note: note.trim() || null })
      setDone(true)
    } catch (err) {
      setError(errorText(err))
    } finally {
      setBusy(false)
    }
  }
  return (
    <form className={shell} onSubmit={submit} data-testid="assistant-callback-form">
      <fieldset>
        <legend className={label}>When should we contact you?</legend>
        <div className="flex flex-wrap gap-1.5">
          {data.slots.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSlot(s)}
              aria-pressed={slot === s}
              className={`rounded-full border px-3 py-1.5 text-[12.5px] transition ${
                slot === s ? 'border-brand bg-brand text-white' : 'border-rule text-ink-2 hover:border-brand'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>
      <label htmlFor="callback-note" className={`${label} mt-3`}>
        Anything we should know? (optional)
      </label>
      <textarea
        id="callback-note"
        rows={2}
        maxLength={300}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className={`${field} resize-none`}
        placeholder="e.g. questions about fees for my course"
      />
      <p className="mt-1 text-[11.5px] text-ink-3">
        A counsellor will see your name, number and a short summary of this chat.
      </p>
      <button type="submit" disabled={busy || !slot} className={`${primary} mt-2 w-full`}>
        {busy ? 'Booking…' : 'Book my callback'}
      </button>
      <ErrorLine text={error} />
    </form>
  )
}

function CallbackDoneCard({ data }) {
  return (
    <div className={`${shell} flex gap-2`} data-testid="assistant-callback-done">
      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-state-live" aria-hidden />
      <div>
        <p className="font-semibold">{data.alreadyBooked ? 'Callback already booked' : 'Callback booked'}</p>
        <p className="text-ink-2">We'll contact you {lowerFirst(data.slot)}.</p>
        <p className="mt-1 font-mono text-[12px] text-ink-3">Reference {data.reference}</p>
      </div>
    </div>
  )
}

/* ---------------------------- draft and handoff --------------------------- */

function DraftConfirmCard({ data, ctx }) {
  const [busy, setBusy] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [error, setError] = useState(null)
  if (hidden) return null

  const go = async (kind, body) => {
    setBusy(true)
    setError(null)
    try {
      await ctx.action(kind, body)
      setHidden(true)
    } catch (err) {
      setError(errorText(err))
    } finally {
      setBusy(false)
    }
  }

  if (data.existing) {
    return (
      <div className={shell} data-testid="assistant-draft-card">
        <p>
          You already have an education application{' '}
          <span className="font-mono">{data.existing.orbitalyApplicationId}</span> ({data.existing.stageLabel}).
        </p>
        <button
          type="button"
          disabled={busy}
          onClick={() => go('handoff', { applicationId: data.existing.applicationId })}
          className={`${primary} mt-3 w-full`}
        >
          {busy ? 'Getting your link…' : 'Continue that application'}
        </button>
        <ErrorLine text={error} />
      </div>
    )
  }

  const rows = [
    data.instituteName && ['Institute', data.instituteName + (data.courseName ? ` · ${data.courseName}` : '')],
    data.totalCostPaise && ['Total cost', inr(data.totalCostPaise)],
    data.arrangedPaise != null && data.totalCostPaise && ['Arranged', inr(data.arrangedPaise)],
    data.gapPaise != null && data.totalCostPaise && ['Funding gap', inr(data.gapPaise)],
  ].filter(Boolean)

  return (
    <div className={shell} data-testid="assistant-draft-card">
      <p className="font-semibold">Start your education funding application</p>
      {rows.length > 0 ? (
        <>
          <p className="mt-1 text-ink-2">I'll fill in what you've told me:</p>
          <dl className="mt-2 space-y-1">
            {rows.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3">
                <dt className="text-ink-2">{k}</dt>
                <dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </>
      ) : (
        <p className="mt-1 text-ink-2">You'll add your institute and costs in the app.</p>
      )}
      {!data.courseName && data.totalCostPaise && (
        <p className="mt-2 text-[12px] text-ink-3">
          Costs are filled in once your institute and course are chosen, so you may need to add them in the app.
        </p>
      )}
      <p className="mt-2 text-[12px] text-ink-3">
        You'll review everything and finish securely in the Orbitaly app. It stays a draft until you submit it.
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" disabled={busy} onClick={() => go('draft')} className={`${primary} flex-1`} data-testid="assistant-draft-yes">
          {busy ? 'Starting…' : 'Yes, start my application'}
        </button>
        <button type="button" onClick={() => setHidden(true)} className={secondary}>
          Not now
        </button>
      </div>
      <ErrorLine text={error} />
    </div>
  )
}

function HandoffCard({ data, ctx }) {
  const expired = data.expiresAt && Date.parse(data.expiresAt) < Date.now()
  return (
    <div className={shell} data-testid="assistant-handoff-card">
      <p className="text-ink-2">
        Application <span className="font-mono text-ink">{data.orbitalyApplicationId}</span> · {data.stageLabel}
      </p>
      {expired ? (
        <p className="mt-2 text-[13px] text-ink-3">This link has expired. Ask me for a new one.</p>
      ) : (
        <a
          href={data.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => ctx.track('assistant_handoff_clicked')}
          className={`${primary} mt-3 w-full`}
          data-testid="assistant-handoff-link"
        >
          Continue in the Orbitaly app <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
      )}
      <p className="mt-2 text-[11.5px] text-ink-3">Secure link: it signs you in, works once and expires in 10 minutes.</p>
    </div>
  )
}

function ApplicationsCard({ data, ctx }) {
  const [busy, setBusy] = useState(null)
  const [error, setError] = useState(null)
  const go = async (id) => {
    setBusy(id)
    setError(null)
    try {
      await ctx.action('handoff', { applicationId: id })
    } catch (err) {
      setError(errorText(err))
    } finally {
      setBusy(null)
    }
  }
  return (
    <div className={shell} data-testid="assistant-applications-card">
      <ul className="divide-y divide-rule">
        {data.items.map((a) => (
          <li key={a.applicationId} className="py-2 first:pt-0 last:pb-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-[13px]">{a.orbitalyApplicationId}</p>
                <p className="text-[12.5px] text-ink-2">
                  {a.purpose}
                  {a.requestedAmountPaise ? ` · ${inr(a.requestedAmountPaise)}` : ''}
                  {a.lenderDisplayName ? ` · ${a.lenderDisplayName}` : ''}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-vivid-wash px-2 py-0.5 text-[11.5px] font-medium text-brand">
                {a.stageLabel}
              </span>
            </div>
            {a.canContinue && (
              <button type="button" disabled={busy === a.applicationId} onClick={() => go(a.applicationId)} className={`${secondary} mt-2`}>
                {busy === a.applicationId ? 'Getting your link…' : 'Open in the app'}
              </button>
            )}
          </li>
        ))}
      </ul>
      <ErrorLine text={error} />
    </div>
  )
}
