export function formatAmount(input: string, allowDecimal = false): string {
  if (!input) return ''

  // Remove commas and invalid characters
  let cleaned = input.replace(/,/g, '')
  cleaned = allowDecimal
    ? cleaned.replace(/[^0-9.]/g, '')
    : cleaned.replace(/[^0-9]/g, '')

  if (!cleaned) return ''

  // Handle multiple decimals — keep only the first
  if (allowDecimal) {
    const parts = cleaned.split('.')
    if (parts.length > 2) cleaned = `${parts[0]}.${parts.slice(1).join('')}`
  }

  // Disallow leading zeros (except when number starts with "0.")
  if (cleaned.startsWith('0') && !cleaned.startsWith('0.')) {
    cleaned = cleaned.replace(/^0+/, '')
  }

  // Stop if user entered only 0 or empty after cleanup
  if (cleaned === '' || cleaned === '0') return ''

  if (allowDecimal) {
    const [intPartRaw, decimalPartRaw = ''] = cleaned.split('.')
    const intPart = intPartRaw.replace(/\B(?=(\d{3})+(?!\d))/g, ',')

    // Limit to 2 decimal places
    const decimalPart = decimalPartRaw.slice(0, 2)

    if (!decimalPart) return intPart
    if (/^0+$/.test(decimalPart)) return intPart
    return `${intPart}.${decimalPart}`
  }

  return cleaned.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}
