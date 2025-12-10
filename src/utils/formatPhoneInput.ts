export const cleanInput = (text: string | undefined): string => {
  if (!text) return ''
  return text.replace(/\D/g, '')
}

export const formatNumber = (cleanNumber: string): string => {
  if (cleanNumber.length === 0) return ''

  const part1 = cleanNumber.substring(0, 3)
  const part2 = cleanNumber.substring(3, 6)
  const part3 = cleanNumber.substring(6, 10)

  let formatted = part1
  if (part2) {
    formatted += ' ' + part2
  }
  if (part3) {
    formatted += ' ' + part3
  }
  return formatted
}
