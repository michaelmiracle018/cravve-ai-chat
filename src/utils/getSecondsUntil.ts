/**
 * Converts a future ISO timestamp into seconds remaining (for countdown timers)
 * @param validUntil ISO date string e.g. "2025-12-18T12:55:49.909Z"
 * @returns number | 0 (if expiration has passed)
 */
export function getSecondsUntil(validUntil: string): number {
  try {
    const expiry = new Date(validUntil).getTime()
    const now = Date.now()

    // If date failed to parse
    if (isNaN(expiry)) {
      console.warn('Invalid date passed to getSecondsUntil:', validUntil)
      return 0
    }

    const diffMs = expiry - now

    // Already expired → return 0 to avoid negative countdown
    if (diffMs <= 0) return 0

    // Convert milliseconds → seconds
    return Math.floor(diffMs / 1000)
  } catch (e) {
    console.error('Error in getSecondsUntil:', e)
    return 0
  }
}
