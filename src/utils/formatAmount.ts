/**
 * Formats a number string with commas.
 *
 * @param input - A string of digits (may include commas or decimals).
 * @param allowDecimal - Whether to keep decimals.
 * @returns Formatted string with commas.
 */
export function formatAmount(input: string, allowDecimal = false): string {
  if (!input) return ''

  // Remove everything except digits and decimal point
  let cleaned = input.replace(/,/g, '')
  if (!allowDecimal) {
    cleaned = cleaned.replace(/[^0-9]/g, '')
  } else {
    cleaned = cleaned.replace(/[^0-9.]/g, '')
  }

  if (!cleaned) return ''

  if (allowDecimal) {
    const [integerPart, decimalPart] = cleaned.split('.')
    const withCommas = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    return decimalPart !== undefined
      ? `${withCommas}.${decimalPart}`
      : withCommas
  }

  // Add commas to integer-only input
  return cleaned.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}
