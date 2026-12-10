/** Indian-format rupees from paise: 50000000 → "₹5,00,000". */
export function inr(paise) {
  const rupees = Math.round((Number(paise) || 0) / 100)
  return `₹${rupees.toLocaleString('en-IN')}`
}

/** Rupees typed by a person: "8 lakh", "8L", "1.2 crore", "8,00,000", "800000" → 800000 (or null). */
export function parseRupees(input) {
  if (input == null) return null
  const text = String(input).toLowerCase().replace(/[₹,\s]/g, '')
  const match = text.match(/^(\d+(?:\.\d+)?)(lakhs?|lacs?|l|crores?|cr|k)?$/)
  if (!match) return null
  const n = Number(match[1])
  const unit = match[2] || ''
  const factor = unit.startsWith('l') ? 100000 : unit.startsWith('c') ? 10000000 : unit === 'k' ? 1000 : 1
  const value = Math.round(n * factor)
  return Number.isFinite(value) ? value : null
}

/** "Tomorrow, morning (10am–1pm)" → "tomorrow, morning (10am–1pm)", for use mid-sentence. */
export const lowerFirst = (s) => (s ? s[0].toLowerCase() + s.slice(1) : s)
