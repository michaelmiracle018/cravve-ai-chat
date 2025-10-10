export function checkIsNumber(value: any): number | false {
  if (value == null) return false

  if (typeof value === 'number' && !isNaN(value)) return value

  if (typeof value !== 'string') return false

  // Trim and normalize
  let sanitized = value.trim()

  // ❌ Reject if it ends with a comma or minus sign
  if (sanitized.endsWith(',') || sanitized.endsWith('-')) return false

  // Replace commas used as decimal separators (e.g. "10,5" → "10.5")
  sanitized = sanitized.replace(',', '.')

  // Allow "10." → treat as "10"
  if (/^\d+\.$/.test(sanitized)) sanitized = sanitized.slice(0, -1)

  const num = Number(sanitized)

  return isNaN(num) ? false : num
}
