// utils/date.ts
export function sanitizeDate(input: string | Date): string {
  const date = input instanceof Date ? input : new Date(input)
  return date.toISOString().split('T')[0] // "YYYY-MM-DD"
}
