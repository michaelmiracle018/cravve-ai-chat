export function findRepeatedIds(ids: number[]): {
  uniqueIds: number[]
  repeatedIds: number[]
  summary: {id: number; count: number; indexes: number[]}[]
} {
  const counts = new Map<number, number>()
  const occurrences = new Map<number, number[]>()

  ids.forEach((id, index) => {
    counts.set(id, (counts.get(id) || 0) + 1)

    if (!occurrences.has(id)) occurrences.set(id, [])
    occurrences.get(id)!.push(index)
  })

  const uniqueIds = Array.from(counts.keys())
  const repeatedIds = uniqueIds.filter(id => counts.get(id)! > 1)
  const summary = uniqueIds.map(id => ({
    id,
    count: counts.get(id)!,
    indexes: occurrences.get(id)!,
  }))

  return {uniqueIds, repeatedIds, summary}
}
