export function formatDateToShortMonthDay(dateString: string): string {
  try {
    const date = new Date(dateString)

    if (isNaN(date.getTime())) {
      throw new Error(`Invalid date: ${dateString}`)
    }

    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: '2-digit',
    }).format(date)
  } catch (error) {
    console.error(error)
    return ''
  }
}
