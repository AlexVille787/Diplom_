import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { RouteItem } from '../types/api'
import type {
  ContactData,
  DirectionBooking,
  PassengerData,
  PaymentMethod,
} from '../types/booking'
import type { FiltersState } from '../utils/filters'
import { BookingContext } from '../hooks/useBooking'
import type { BookingContextValue } from '../hooks/useBooking'

const emptyContact: ContactData = {
  firstName: '',
  lastName: '',
  patronymic: '',
  phone: '',
  email: '',
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<RouteItem | null>(null)
  const [departure, setDeparture] = useState<DirectionBooking | null>(null)
  const [arrival, setArrival] = useState<DirectionBooking | null>(null)
  const [passengers, setPassengers] = useState<PassengerData[]>([])
  const [contact, setContact] = useState<ContactData>(emptyContact)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash')
  const [searchFilters, setSearchFilters] = useState<FiltersState | null>(null)
  const [filtersUrlKey, setFiltersUrlKey] = useState<string | null>(null)
  const [lastSearch, setLastSearch] = useState('')

  const value = useMemo<BookingContextValue>(
    () => ({
      route,
      setRoute,
      departure,
      setDeparture,
      arrival,
      setArrival,
      passengers,
      setPassengers,
      contact,
      setContact,
      paymentMethod,
      setPaymentMethod,
      searchFilters,
      setSearchFilters,
      filtersUrlKey,
      setFiltersUrlKey,
      lastSearch,
      setLastSearch,
      resetBooking: () => {
        setRoute(null)
        setDeparture(null)
        setArrival(null)
        setPassengers([])
        setContact(emptyContact)
        setPaymentMethod('cash')
        setSearchFilters(null)
        setFiltersUrlKey(null)
        setLastSearch('')
      },
    }),
    [
      route,
      departure,
      arrival,
      passengers,
      contact,
      paymentMethod,
      searchFilters,
      filtersUrlKey,
      lastSearch,
    ],
  )

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  )
}
