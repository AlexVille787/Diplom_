import { request } from './http'
import type {
  City,
  CoachWithSeats,
  LastRoute,
  OrderRequest,
  OrderResponse,
  RoutesParams,
  RoutesResponse,
  SeatsParams,
} from '../types/api'

export function fetchCities(name: string): Promise<City[]> {
  return request<City[]>('/routes/cities', { query: { name: name || 'А' } })
}

export function fetchRoutes(params: RoutesParams): Promise<RoutesResponse> {
  return request<RoutesResponse>('/routes', { query: { ...params } })
}

export function fetchLastRoutes(): Promise<LastRoute[]> {
  return request<LastRoute[]>('/routes/last')
}

export function fetchSeats(
  routeId: string,
  params: SeatsParams = {},
): Promise<CoachWithSeats[]> {
  return request<CoachWithSeats[]>(`/routes/${routeId}/seats`, {
    query: { ...params },
  })
}

export function createOrder(order: OrderRequest): Promise<OrderResponse> {
  return request<OrderResponse>('/order', { method: 'POST', body: order })
}

export function subscribe(email: string): Promise<void> {
  return request<void>('/subscribe', { method: 'POST', query: { email } })
}
