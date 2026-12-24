import { createContext, useContext } from 'react'
import type { RouteItem } from '../types/api'
import type {
  ContactData,
  DirectionBooking,
  PassengerData,
  PaymentMethod,
} from '../types/booking'
import type { FiltersState } from '../utils/filters'

export interface BookingContextValue {
  route: RouteItem | null
  setRoute: (route: RouteItem | null) => void
  departure: DirectionBooking | null
  setDeparture: (booking: DirectionBooking | null) => void
  arrival: DirectionBooking | null
  setArrival: (booking: DirectionBooking | null) => void
  passengers: PassengerData[]
  setPassengers: (passengers: PassengerData[]) => void
  contact: ContactData
  setContact: (contact: ContactData) => void
  paymentMethod: PaymentMethod
  setPaymentMethod: (method: PaymentMethod) => void
  searchFilters: FiltersState | null
  setSearchFilters: (filters: FiltersState | null) => void
  filtersUrlKey: string | null
  setFiltersUrlKey: (key: string | null) => void
  lastSearch: string
  setLastSearch: (search: string) => void
  resetBooking: () => void
}

export const BookingContext = createContext<BookingContextValue | null>(null)

export function useBooking(): BookingContextValue {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error('useBooking должен использоваться внутри BookingProvider')
  }
  return context
}
