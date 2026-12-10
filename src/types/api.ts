export interface City {
  _id: string
  name: string
}

export interface Train {
  _id: string
  name: string
}

export type WagonClass = 'first' | 'second' | 'third' | 'fourth'

export interface StationPoint {
  railway_station_name: string
  city: City
  datetime: number
}

export interface ClassPriceInfo {
  price?: number
  top_price?: number
  bottom_price?: number
  side_price?: number
  linens_price?: number
  wifi_price?: number
}

export type PriceInfo = Partial<Record<WagonClass, ClassPriceInfo>>

export type SeatsInfo = Partial<Record<WagonClass, number>>

export interface RouteDirection {
  _id: string
  have_first_class: boolean
  have_second_class: boolean
  have_third_class: boolean
  have_fourth_class: boolean
  have_wifi: boolean
  have_air_conditioning: boolean
  is_express: boolean
  train: Train
  from: StationPoint
  to: StationPoint
  min_price: number
  duration: number
  price_info: PriceInfo
  available_seats: number
  available_seats_info: SeatsInfo
}

export interface RouteItem {
  have_first_class: boolean
  have_second_class: boolean
  have_third_class: boolean
  have_fourth_class: boolean
  have_wifi: boolean
  have_air_conditioning: boolean
  is_express: boolean
  min_price: number
  available_seats: number
  available_seats_info: SeatsInfo
  departure: RouteDirection
  arrival?: RouteDirection
}

export interface RoutesResponse {
  total_count: number
  items: RouteItem[]
}

export type LastRoute = RouteItem

export interface Coach {
  _id: string
  name: string
  class_type: WagonClass
  have_wifi: boolean
  have_air_conditioning: boolean
  price: number
  top_price: number
  bottom_price: number
  side_price: number
  linens_price: number
  wifi_price: number
  is_linens_included: boolean
  available_seats: number
  train: string
}

export interface CoachSeat {
  index: number
  available: boolean
}

export interface CoachWithSeats {
  coach: Coach
  seats: CoachSeat[]
}

export interface OrderUser {
  first_name: string
  last_name: string
  patronymic: string
  phone: string
  email: string
  payment_method: 'cash' | 'online'
}

export interface PersonInfo {
  is_adult: boolean
  first_name: string
  last_name: string
  patronymic: string
  gender: boolean
  birthday: string
  document_type: string
  document_data: string
}

export interface OrderSeat {
  coach_id: string
  person_info: PersonInfo
  seat_number: number
  is_child: boolean
  include_children_seat: boolean
}

export interface OrderDirection {
  route_direction_id: string
  seats: OrderSeat[]
}

export interface OrderRequest {
  user: OrderUser
  departure: OrderDirection
  arrival?: OrderDirection
}

export interface OrderResponse {
  message?: string
  order_id?: string | number
}

export type RoutesSort = 'date' | 'price' | 'duration'

export interface RoutesParams {
  from_city_id: string
  to_city_id: string
  date_start?: string
  date_end?: string
  date_start_arrival?: string
  date_end_arrival?: string
  have_first_class?: boolean
  have_second_class?: boolean
  have_third_class?: boolean
  have_fourth_class?: boolean
  have_wifi?: boolean
  have_air_conditioning?: boolean
  have_express?: boolean
  price_from?: number
  price_to?: number
  start_departure_hour_from?: number
  start_departure_hour_to?: number
  start_arrival_hour_from?: number
  start_arrival_hour_to?: number
  end_departure_hour_from?: number
  end_departure_hour_to?: number
  end_arrival_hour_from?: number
  end_arrival_hour_to?: number
  limit?: number
  offset?: number
  sort?: RoutesSort
}

export interface SeatsParams {
  have_first_class?: boolean
  have_second_class?: boolean
  have_third_class?: boolean
  have_fourth_class?: boolean
  have_wifi?: boolean
  have_air_conditioning?: boolean
}
