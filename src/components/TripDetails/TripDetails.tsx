import { useBooking } from '../../hooks/useBooking'
import type { RouteDirection } from '../../types/api'
import type { DirectionBooking } from '../../types/booking'
import { formatDate, formatTime } from '../../utils/format'
import { formatPrice } from '../../utils/format'
import HumanIcon from '../../assets/icons/CircleHuman.svg?react'
import styles from './TripDetails.module.css'

function DirectionCard({
  label,
  direction,
}: {
  label: string
  direction: RouteDirection
}) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <span className={styles.cardLabel}>{label}</span>
        <span className={styles.cardDate}>
          {formatDate(direction.from.datetime)}
        </span>
      </div>
      <div className={styles.cardRow}>
        <span>№ Поезда</span>
        <b>{direction.train.name}</b>
      </div>
      <div className={styles.cardRow}>
        <span>Название</span>
        <span className={styles.routeName}>
          {direction.from.city.name} — {direction.to.city.name}
        </span>
      </div>
      <div className={styles.times}>
        <div>
          <b className={styles.time}>{formatTime(direction.from.datetime)}</b>
          <span className={styles.cityName}>{direction.from.city.name}</span>
          <span className={styles.station}>
            {direction.from.railway_station_name}
          </span>
        </div>
        <div>
          <b className={styles.time}>{formatTime(direction.to.datetime)}</b>
          <span className={styles.cityName}>{direction.to.city.name}</span>
          <span className={styles.station}>
            {direction.to.railway_station_name}
          </span>
        </div>
      </div>
    </div>
  )
}

export function TripDetails() {
  const { route, departure, arrival } = useBooking()

  if (!route) return null

  const bookings: (DirectionBooking | null)[] = [departure, arrival]
  const adultsPrice = bookings.reduce(
    (sum, b) => sum + (b?.adultsPrice ?? 0),
    0,
  )
  const childrenPrice = bookings.reduce(
    (sum, b) => sum + (b?.childrenPrice ?? 0),
    0,
  )
  const adultsCount = departure?.ticketsCount.adults ?? 0
  const childrenCount =
    (departure?.ticketsCount.children ?? 0) +
    (departure?.ticketsCount.childrenNoSeat ?? 0)

  return (
    <aside className={styles.details}>
      <h3 className={styles.title}>Детали поездки</h3>
      <DirectionCard label="Туда" direction={route.departure} />
      {route.arrival && (
        <DirectionCard label="Обратно" direction={route.arrival} />
      )}

      {(adultsCount > 0 || childrenCount > 0) && (
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.cardLabel}>
              <HumanIcon className={styles.humanIcon} /> Пассажиры
            </span>
          </div>
          {adultsCount > 0 && (
            <div className={styles.cardRow}>
              <span>{adultsCount} Взрослых</span>
              <span>{formatPrice(adultsPrice)}</span>
            </div>
          )}
          {childrenCount > 0 && (
            <div className={styles.cardRow}>
              <span>{childrenCount} Ребёнок</span>
              <span>{formatPrice(childrenPrice)}</span>
            </div>
          )}
        </div>
      )}

      <div className={styles.total}>
        <span>Итог</span>
        <b className={styles.totalPrice}>
          {formatPrice(adultsPrice + childrenPrice)}
        </b>
      </div>
    </aside>
  )
}
