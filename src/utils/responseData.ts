export function responseInfo<T>(response?: T): T | undefined {
  if (response == null) return undefined

  if (Array.isArray(response)) {
    return response.length > 0 ? response : undefined
  }

  if (typeof response === 'object') {
    return Object.keys(response).length > 0 ? response : undefined
  }

  // For primitives like strings/numbers
  if (typeof response === 'string')
    return response.trim() ? response : undefined
  if (typeof response === 'number')
    return isNaN(response) ? undefined : response

  return undefined
}

export function responseToBoolean(response?: any): boolean {
  if (response == null) return false

  if (Array.isArray(response)) return response.length > 0
  if (typeof response === 'object') return Object.keys(response).length > 0
  if (typeof response === 'string') return response.trim().length > 0
  if (typeof response === 'number') return !isNaN(response)

  return false
}
