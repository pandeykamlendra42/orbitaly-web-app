import { useMemo, useState } from 'react'
import { LEDGER, LOAN_ESTIMATE } from '../content/home'

/**
 * Cost of the journey → funding gap → indicative EMI.
 *
 * Everything is computed in the browser and nothing is stored or sent. The
 * EMI is the standard reducing-balance formula with repayment starting
 * straight away; many education loans add a moratorium during the course,
 * which the footnote says. Rates here are illustrative, never a quote.
 */

const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN')
const digits = (v) => Number(String(v).replace(/[^\d]/g, '')) || 0
const MAX_AMOUNT = 99_99_99_999 // ₹99.99 crore — keeps a pasted typo from breaking the layout

function emi(principal, annualRatePct, months) {
  if (principal <= 0 || months <= 0) return 0
  const r = annualRatePct / 12 / 100
  if (r === 0) return principal / months
  const f = Math.pow(1 + r, months)
  return (principal * r * f) / (f - 1)
}

function MoneyInput({ id, value, onChange, className = '', label }) {
  return (
    <div className={`flex items-center gap-1 rounded-md bg-white/[0.06] px-2.5 py-1.5 ring-1 ring-white/15 focus-within:ring-brand-bright ${className}`}>
      <span aria-hidden="true" className="font-mono text-[13px] text-white/45">₹</span>
      <input
        id={id}
        aria-label={label}
        inputMode="numeric"
        autoComplete="off"
        value={value.toLocaleString('en-IN')}
        onChange={(e) => onChange(Math.min(digits(e.target.value), MAX_AMOUNT))}
        className="w-full min-w-0 bg-transparent text-right font-mono text-[14px] text-white outline-none"
      />
    </div>
  )
}

function Slider({ id, label, value, min, max, step, onChange, format }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[14px] text-white/75">
          {label}
        </label>
        <span className="font-mono text-[15px] text-white">{format(value)}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full accent-[#00aeef]"
      />
      <div className="mt-1 flex justify-between font-mono text-[10.5px] text-white/35">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  )
}

function StepHead({ n, children }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-white/15 pb-4">
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
        <span className="text-brand-bright">{n}</span> · {children}
      </span>
    </div>
  )
}

export default function FundingCalculator() {
  const [lines, setLines] = useState(() => LEDGER.lines.map((l) => ({ ...l })))
  const [contribution, setContribution] = useState(LOAN_ESTIMATE.contribution)
  const [rate, setRate] = useState(LOAN_ESTIMATE.rate.default)
  const [years, setYears] = useState(LOAN_ESTIMATE.tenure.default)

  const total = lines.reduce((s, l) => s + l.amount, 0)
  const tuition = lines.find((l) => l.primary)?.amount ?? 0
  const tuitionShare = total ? Math.round((tuition / total) * 100) : 0
  const gap = Math.max(total - contribution, 0)
  const months = years * 12

  const { monthly, interest, payable } = useMemo(() => {
    const m = emi(gap, rate, months)
    return { monthly: m, interest: m * months - gap, payable: m * months }
  }, [gap, rate, months])
  const principalShare = payable ? (gap / payable) * 100 : 100

  const setLine = (i) => (amount) =>
    setLines((ls) => ls.map((l, k) => (k === i ? { ...l, amount } : l)))
  const reset = () => {
    setLines(LEDGER.lines.map((l) => ({ ...l })))
    setContribution(LOAN_ESTIMATE.contribution)
    setRate(LOAN_ESTIMATE.rate.default)
    setYears(LOAN_ESTIMATE.tenure.default)
  }

  return (
    <figure className="m-0">
      <div className="bg-white/[0.04] px-5 py-7 ring-1 ring-white/12 sm:px-8 sm:py-8">
        {/* 1 · Cost of the journey */}
        <StepHead n="01">Cost of the journey — edit any line</StepHead>
        <ul>
          {lines.map((l, i) => (
            <li
              key={l.label}
              className="grid grid-cols-[1fr_9.5rem] items-center gap-4 border-b border-white/[0.09] py-2.5 sm:grid-cols-[1fr_11rem]"
            >
              <label htmlFor={`cost-${i}`} className="min-w-0">
                <span className={`text-[14.5px] ${l.primary ? 'font-semibold text-white' : 'text-white/75'}`}>
                  {l.label}
                </span>
                {l.note && (
                  <span className="ml-2 hidden font-mono text-[10.5px] text-white/35 sm:inline">
                    {l.note}
                  </span>
                )}
              </label>
              <MoneyInput id={`cost-${i}`} value={l.amount} onChange={setLine(i)} />
            </li>
          ))}
        </ul>
        <div className="flex items-baseline justify-between gap-4 pt-5">
          <span className="font-display text-[16px] font-bold tracking-tight text-white">Total</span>
          <span className="font-mono text-[22px] font-semibold text-brand-bright" aria-live="polite">
            {inr(total)}
          </span>
        </div>
        {total > 0 && (
          <p className="mt-3 text-[13.5px] leading-relaxed text-white/55">
            The course fee is <span className="font-mono text-brand-bright">{tuitionShare}%</span> of
            the total.
          </p>
        )}

        {/* 2 · Funding gap */}
        <div className="mt-9">
          <StepHead n="02">Your funding gap</StepHead>
          <div className="grid grid-cols-[1fr_9.5rem] items-center gap-4 border-b border-white/[0.09] py-3 sm:grid-cols-[1fr_11rem]">
            <label htmlFor="contribution" className="text-[14.5px] text-white/75">
              What your family can put in
            </label>
            <MoneyInput id="contribution" value={contribution} onChange={setContribution} />
          </div>
          <div className="flex items-baseline justify-between gap-4 pt-4">
            <span className="text-[15px] font-semibold text-white">Funding gap (loan amount)</span>
            <span className="font-mono text-[18px] font-semibold text-white" aria-live="polite">
              {inr(gap)}
            </span>
          </div>
        </div>

        {/* 3 · Indicative EMI */}
        <div className="mt-9">
          <StepHead n="03">Indicative EMI</StepHead>
          {gap === 0 ? (
            <p className="pt-5 text-[14.5px] leading-relaxed text-white/70">
              No funding gap — what your family can put in covers the full cost.
            </p>
          ) : (
            <>
              <div className="mt-6 grid gap-7 sm:grid-cols-2">
                <Slider
                  id="rate"
                  label="Interest rate"
                  value={rate}
                  {...LOAN_ESTIMATE.rate}
                  onChange={setRate}
                  format={(v) => `${v.toFixed(2)}% p.a.`}
                />
                <Slider
                  id="tenure"
                  label="Tenure"
                  value={years}
                  {...LOAN_ESTIMATE.tenure}
                  onChange={setYears}
                  format={(v) => `${v} yr${v === 1 ? '' : 's'}`}
                />
              </div>

              <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-4" aria-live="polite">
                {[
                  ['Monthly EMI', inr(monthly), true],
                  ['Tenure', `${months} months`],
                  ['Total interest', inr(interest)],
                  ['Total repayable', inr(payable)],
                ].map(([k, v, hero]) => (
                  <div key={k} className="flex flex-col-reverse gap-1 bg-brand-deep/60 px-4 py-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">{k}</dt>
                    <dd className={`font-mono font-semibold ${hero ? 'text-[20px] text-brand-bright' : 'text-[15px] text-white'}`}>
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Principal vs interest, so the cost of borrowing is visible. */}
              <div className="mt-5">
                <div className="flex h-2 overflow-hidden rounded-full bg-amber-300/80" aria-hidden="true">
                  <div className="h-full bg-brand-bright" style={{ width: `${principalShare}%` }} />
                </div>
                <div className="mt-2 flex justify-between font-mono text-[10.5px] text-white/50">
                  <span><span className="text-brand-bright">■</span> Principal {inr(gap)}</span>
                  <span><span className="text-amber-300">■</span> Interest {inr(interest)}</span>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={reset}
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50 underline-offset-4 hover:text-white hover:underline"
          >
            Reset to example
          </button>
        </div>
      </div>

      <figcaption className="mt-3 text-[12px] leading-[1.6] text-white/45">
        Indicative only, not a quote or an offer. Starts from a worked example: {LEDGER.caption.replace(/^Worked example · /i, '').replace(/ · /g, ', ')}.
        Assumes repayment starts immediately; many education loans have a moratorium during the
        course, which increases total interest. Actual rate, tenure, fees and EMI are set by the
        lender and depend on your profile.
      </figcaption>
    </figure>
  )
}
