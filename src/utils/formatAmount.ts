import Decimal from 'decimal.js'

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

export function formatNumberBeforeSubmit(input: string): string {
  if (!input) return ''

  // Remove commas and spaces
  let cleaned = input.replace(/,/g, '').trim()

  // Keep only digits and at most one decimal point
  cleaned = cleaned.replace(/[^0-9.]/g, '')

  // If more than one decimal point, keep only the first
  const parts = cleaned.split('.')
  if (parts.length > 2) {
    cleaned = parts[0] + '.' + parts.slice(1).join('')
  }

  // If it ends with a dot (like "1222.") — remove it
  if (/^\d+\.$/.test(cleaned)) {
    return cleaned.slice(0, -1)
  }

  // If decimal part is 0 or all zeros (like "1222.0" or "1222.00") — remove decimals
  if (/^\d+\.(0+)$/.test(cleaned)) {
    return cleaned.split('.')[0]
  }

  // If it has valid decimals (e.g., "1222.32") — keep them
  if (/^\d+\.\d+$/.test(cleaned)) {
    // Trim trailing zeros in decimals
    cleaned = cleaned.replace(/(\.\d*?[1-9])0+$/, '$1')
    return cleaned
  }

  return cleaned
}

export function handleNumberInput(
  currentValue: string,
  newValue: string,
  decimalPlaces: number = 2,
): string {
  // Remove commas
  let value = newValue.replace(/,/g, '')

  // Allow only digits and one dot
  if (!/^\d*\.?\d*$/.test(value)) return currentValue

  const parts = value.split('.')
  if (parts.length > 2) return currentValue

  // Prevent invalid leading zeros
  if (
    parts[0].length > 1 &&
    parts[0].startsWith('0') &&
    !value.startsWith('0.')
  ) {
    return currentValue
  }

  // Truncate decimals (NO flicker)
  if (parts[1]?.length > decimalPlaces) {
    parts[1] = parts[1].slice(0, decimalPlaces)
    value = parts.join('.')
  }

  // Prevent starting with "."
  if (value.startsWith('.')) value = '0' + value

  // Add commas
  const [integer, decimal] = value.split('.')
  const withCommas = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',')

  return decimal !== undefined ? `${withCommas}.${decimal}` : withCommas
}

export function decimalStringToNumber(input: string): number {
  return new Decimal(input).toNumber()
}

export function handleNumberInputWithNoDecimal(
  currentValue: string,
  newValue: string,
): string {
  // Remove commas
  let value = newValue.replace(/,/g, '')

  // Allow ONLY digits
  if (!/^\d*$/.test(value)) return currentValue

  // Prevent invalid leading zeros (e.g. 00012)
  if (value.length > 1 && value.startsWith('0')) {
    value = value.replace(/^0+/, '')
  }

  // Add commas formatting
  const withCommas = value.replace(/\B(?=(\d{3})+(?!\d))/g, ',')

  return withCommas
}

export const normalizeToLocalNumber = (input: string): string => {
  if (!input) return ''

  // 1. Remove spaces and non-numeric except +
  let value = input.replace(/\s+/g, '')

  // 2. Remove leading +
  value = value.replace(/^\+/, '')

  const COUNTRY_CODES = ['233', '234']

  for (const code of COUNTRY_CODES) {
    if (value.startsWith(code)) {
      value = value.slice(code.length)
      break
    }
  }

  // 3. Ensure number starts with 0
  if (!value.startsWith('0')) {
    value = '0' + value
  }

  // 4. Keep only digits
  value = value.replace(/\D/g, '')

  return value
}

export const normalizeToAccountNumber = (input: string): string => {
  if (!input) return ''

  // Remove everything except digits
  const value = input.replace(/[^0-9]/g, '')

  return value
}

export function handleNumberInputWithoutCommas(
  currentValue: string,
  newValue: string,
  decimalPlaces: number = 2,
): string {
  let value = newValue

  // Allow only digits and one dot
  if (!/^\d*\.?\d*$/.test(value)) return currentValue

  const parts = value.split('.')
  if (parts.length > 2) return currentValue

  // Prevent invalid leading zeros
  if (
    parts[0].length > 1 &&
    parts[0].startsWith('0') &&
    !value.startsWith('0.')
  ) {
    return currentValue
  }

  // Truncate decimals
  if (parts[1]?.length > decimalPlaces) {
    parts[1] = parts[1].slice(0, decimalPlaces)
    value = parts.join('.')
  }

  // Prevent starting with "."
  if (value.startsWith('.')) value = '0' + value

  return value
}
