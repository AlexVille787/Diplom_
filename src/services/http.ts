export const BASE_URL = 'https://students.netoservices.ru/fe-diplom'

type QueryParams = Record<string, string | number | boolean | undefined>

interface RequestOptions {
  method?: 'GET' | 'POST'
  query?: QueryParams
  body?: unknown
}

export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

function buildQueryString(query: QueryParams): string {
  const searchParams = new URLSearchParams()
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined) {
      searchParams.set(key, String(value))
    }
  }
  const queryString = searchParams.toString()
  return queryString ? `?${queryString}` : ''
}

export async function request<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { method = 'GET', query, body } = options
  const url = `${BASE_URL}${path}${query ? buildQueryString(query) : ''}`

  const response = await fetch(url, {
    method,
    headers:
      body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  const text = await response.text()

  if (!response.ok) {
    throw new ApiError(response.status, text || response.statusText)
  }

  return (text ? JSON.parse(text) : undefined) as T
}
