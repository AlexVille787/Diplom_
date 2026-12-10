import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { RouteItem } from '../types/api'
import type {
  ContactData,
  DirectionBooking,
  PassengerData,
  PaymentMethod,
} from '../types/booking'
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
      resetBooking: () => {
        setRoute(null)
        setDeparture(null)
        setArrival(null)
        setPassengers([])
        setContact(emptyContact)
        setPaymentMethod('cash')
      },
    }),
    [route, departure, arrival, passengers, contact, paymentMethod],
  )

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  )
}
