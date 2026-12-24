import type { WagonClass } from './api'

export interface SelectedSeat {
  coachId: string
  seatNumber: number
}

export interface TicketGroup {
  classType: WagonClass | null
  coachId: string | null
  seats: SelectedSeat[]
  price: number
}

export interface DirectionBooking {
  directionId: string
  adults: TicketGroup
  children: TicketGroup
  childrenNoSeat: number
  seatsPrice: number
  adultsPrice: number
  childrenPrice: number
}

export interface PassengerData {
  id: string
  type: 'adult' | 'child'
  lastName: string
  firstName: string
  patronymic: string
  gender: 'male' | 'female'
  birthday: Date | null
  limitedMobility: boolean
  documentType: 'passport' | 'birth_cert'
  docSeries: string
  docNumber: string
  confirmed: boolean
}

export interface ContactData {
  firstName: string
  lastName: string
  patronymic: string
  phone: string
  email: string
}

export type PaymentMethod = 'cash' | 'online'
