export type PaginationItem = number | 'ellipsis'

export function getPaginationRange(
  currentPage: number,
  totalPages: number,
): PaginationItem[] {
  if (totalPages <= 1) return totalPages === 1 ? [1] : []

  const range: PaginationItem[] = [1]
  const left = Math.max(2, currentPage - 1)
  const right = Math.min(totalPages - 1, currentPage + 1)

  if (left > 2) range.push('ellipsis')
  for (let page = left; page <= right; page++) {
    range.push(page)
  }
  if (right < totalPages - 1) range.push('ellipsis')
  if (totalPages > 1) range.push(totalPages)

  return range
}
