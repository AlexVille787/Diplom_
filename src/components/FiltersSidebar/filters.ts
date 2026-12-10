import type { RoutesParams, WagonClass } from '../../types/api'
import { toApiDate } from '../../utils/format'

export interface HourRange {
  from: number | null
  to: number | null
}

export interface DirectionFilters {
  enabled: boolean
  departure: HourRange
  arrival: HourRange
}

export interface FiltersState {
  dateStart: Date | null
  dateEnd: Date | null
  classes: Record<WagonClass, boolean>
  wifi: boolean
  express: boolean
  priceFrom: number | null
  priceTo: number | null
  there: DirectionFilters
  back: DirectionFilters
}

const emptyDirection: DirectionFilters = {
  enabled: false,
  departure: { from: null, to: null },
  arrival: { from: null, to: null },
}

export function createDefaultFilters(
  dateStart: Date | null,
  dateEnd: Date | null,
): FiltersState {
  return {
    dateStart,
    dateEnd,
    classes: { first: false, second: false, third: false, fourth: false },
    wifi: false,
    express: false,
    priceFrom: null,
    priceTo: null,
    there: structuredClone(emptyDirection),
    back: structuredClone(emptyDirection),
  }
}

export function filtersToParams(filters: FiltersState): Partial<RoutesParams> {
  const params: Partial<RoutesParams> = {}
  if (filters.dateStart) params.date_start = toApiDate(filters.dateStart)
  if (filters.dateEnd) params.date_end = toApiDate(filters.dateEnd)
  if (filters.classes.first) params.have_first_class = true
  if (filters.classes.second) params.have_second_class = true
  if (filters.classes.third) params.have_third_class = true
  if (filters.classes.fourth) params.have_fourth_class = true
  if (filters.wifi) params.have_wifi = true
  if (filters.express) params.have_express = true
  if (filters.priceFrom !== null) params.price_from = filters.priceFrom
  if (filters.priceTo !== null) params.price_to = filters.priceTo
  if (filters.there.enabled) {
    if (filters.there.departure.from !== null)
      params.start_departure_hour_from = filters.there.departure.from
    if (filters.there.departure.to !== null)
      params.start_departure_hour_to = filters.there.departure.to
    if (filters.there.arrival.from !== null)
      params.start_arrival_hour_from = filters.there.arrival.from
    if (filters.there.arrival.to !== null)
      params.start_arrival_hour_to = filters.there.arrival.to
  }
  if (filters.back.enabled) {
    if (filters.back.departure.from !== null)
      params.end_departure_hour_from = filters.back.departure.from
    if (filters.back.departure.to !== null)
      params.end_departure_hour_to = filters.back.departure.to
    if (filters.back.arrival.from !== null)
      params.end_arrival_hour_from = filters.back.arrival.from
    if (filters.back.arrival.to !== null)
      params.end_arrival_hour_to = filters.back.arrival.to
  }
  return params
}
