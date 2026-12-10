import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useBooking } from '../../hooks/useBooking'
import { fetchSeats } from '../../services/api'
import type {
  CoachWithSeats,
  RouteDirection,
  WagonClass,
} from '../../types/api'
import type { DirectionBooking, TicketsCount } from '../../types/booking'
import { formatDuration, formatPrice, formatTime } from '../../utils/format'
import {
  childPriceRate,
  wagonClassLabels,
  wagonClassOrder,
} from '../../utils/wagonClass'
import { Button } from '../../components/Button/Button'
import { Counter } from '../../components/Counter/Counter'
import { CoachScheme } from '../../components/CoachScheme/CoachScheme'
import { LastTickets } from '../../components/LastTickets/LastTickets'
import { Loader } from '../../components/Loader/Loader'
import ArrowIcon from '../../assets/icons/Arrow.svg?react'
import SedentaryIcon from '../../assets/icons/Sedentary.svg?react'
import PlatzkartIcon from '../../assets/icons/OpenPlanSleepingCarriage.svg?react'
import CoupeIcon from '../../assets/icons/Coupe.svg?react'
import LuxIcon from '../../assets/icons/Star.svg?react'
import WiFiIcon from '../../assets/icons/WiFi.svg?react'
import ConditionerIcon from '../../assets/icons/Conditioner.svg?react'
import BeddingIcon from '../../assets/icons/Bedding.svg?react'
import styles from './SeatsPage.module.css'

const classIcons: Record<WagonClass, typeof CoupeIcon> = {
  fourth: SedentaryIcon,
  third: PlatzkartIcon,
  second: CoupeIcon,
  first: LuxIcon,
}

function getSeatPrice(coach: CoachWithSeats['coach']): number {
  return coach.price > 0 ? coach.price : coach.bottom_price || coach.top_price
}

interface DirectionSectionProps {
  direction: RouteDirection
  reverse?: boolean
  booking: DirectionBooking | null
  onChange: (booking: DirectionBooking) => void
}

function DirectionSection({
  direction,
  reverse,
  booking,
  onChange,
}: DirectionSectionProps) {
  const [coaches, setCoaches] = useState<CoachWithSeats[] | null>(null)
  const [hasError, setHasError] = useState(false)

  const ticketsCount: TicketsCount = booking?.ticketsCount ?? {
    adults: 1,
    children: 0,
    childrenNoSeat: 0,
  }
  const classType = booking?.classType ?? null
  const coachId = booking?.coachId ?? null
  const selectedSeats = booking?.seats ?? []

  useEffect(() => {
    let cancelled = false
    fetchSeats(direction._id)
      .then((result) => {
        if (!cancelled) setCoaches(result)
      })
      .catch(() => {
        if (!cancelled) setHasError(true)
      })
    return () => {
      cancelled = true
    }
  }, [direction._id])

  const seatsNeeded = ticketsCount.adults + ticketsCount.children
  const filteredCoaches = (coaches ?? []).filter(
    (item) => !classType || item.coach.class_type === classType,
  )
  const selectedCoach =
    filteredCoaches.find((item) => item.coach._id === coachId) ?? null

  function emit(partial: Partial<DirectionBooking>) {
    const next: DirectionBooking = {
      directionId: direction._id,
      ticketsCount,
      classType,
      coachId,
      seats: selectedSeats,
      seatsPrice: 0,
      adultsPrice: 0,
      childrenPrice: 0,
      ...partial,
    }
    const coach = filteredCoaches.find(
      (item) => item.coach._id === next.coachId,
    )
    if (coach) {
      const seatPrice = getSeatPrice(coach.coach)
      next.adultsPrice = seatPrice * next.ticketsCount.adults
      next.childrenPrice =
        Math.round(seatPrice * childPriceRate) * next.ticketsCount.children
      next.seatsPrice = next.adultsPrice + next.childrenPrice
    }
    onChange(next)
  }

  function toggleSeat(index: number) {
    if (selectedSeats.includes(index)) {
      emit({ seats: selectedSeats.filter((seat) => seat !== index) })
    } else if (selectedSeats.length < seatsNeeded) {
      emit({ seats: [...selectedSeats, index] })
    }
  }

  return (
    <section className={styles.directionSection}>
      <div className={styles.trainSummary}>
        <span className={styles.directionBadge}>
          <ArrowIcon
            className={`${styles.badgeArrow} ${reverse ? styles.badgeArrowReverse : ''}`}
          />
        </span>
        <div className={styles.trainInfo}>
          <b>{direction.train.name}</b>
          <span>
            {direction.from.city.name} — {direction.to.city.name}
          </span>
        </div>
        <div className={styles.trainTimes}>
          <b>{formatTime(direction.from.datetime)}</b>
          <span className={styles.trainDuration}>
            {formatDuration(direction.duration)}
          </span>
          <b>{formatTime(direction.to.datetime)}</b>
        </div>
        <Link to="/search" className={styles.changeTrain}>
          Выбрать другой поезд
        </Link>
      </div>

      <div className={styles.block}>
        <h3 className={styles.blockTitle}>Количество билетов</h3>
        <div className={styles.counters}>
          <label className={styles.counterItem}>
            <span>Взрослых</span>
            <Counter
              value={ticketsCount.adults}
              min={1}
              max={10}
              onChange={(adults) =>
                emit({ ticketsCount: { ...ticketsCount, adults }, seats: [] })
              }
            />
          </label>
          <label className={styles.counterItem}>
            <span>Детских</span>
            <Counter
              value={ticketsCount.children}
              min={0}
              max={10}
              onChange={(children) =>
                emit({ ticketsCount: { ...ticketsCount, children }, seats: [] })
              }
            />
          </label>
          <label className={styles.counterItem}>
            <span>Детских «без места»</span>
            <Counter
              value={ticketsCount.childrenNoSeat}
              min={0}
              max={10}
              onChange={(childrenNoSeat) =>
                emit({ ticketsCount: { ...ticketsCount, childrenNoSeat } })
              }
            />
          </label>
        </div>
      </div>

      <div className={styles.block}>
        <h3 className={styles.blockTitle}>Тип вагона</h3>
        <div className={styles.classPicker}>
          {wagonClassOrder.map((wagonClass) => {
            const Icon = classIcons[wagonClass]
            const available =
              (direction.available_seats_info[wagonClass] ?? 0) > 0
            const isActive = classType === wagonClass
            return (
              <button
                key={wagonClass}
                type="button"
                className={`${styles.classButton} ${isActive ? styles.classActive : ''}`}
                disabled={!available}
                onClick={() =>
                  emit({
                    classType: isActive ? null : wagonClass,
                    coachId: null,
                    seats: [],
                  })
                }
              >
                <Icon className={styles.classIcon} />
                <span>{wagonClassLabels[wagonClass]}</span>
              </button>
            )
          })}
        </div>
      </div>

      {hasError && <p className={styles.note}>Не удалось загрузить вагоны.</p>}
      {!coaches && !hasError && <Loader text="Загрузка вагонов" />}

      {coaches && (
        <div className={styles.block}>
          <div className={styles.wagonNumbers}>
            <span className={styles.blockTitle}>Вагоны</span>
            {filteredCoaches.map((item, index) => (
              <button
                key={item.coach._id}
                type="button"
                className={`${styles.wagonNumber} ${item.coach._id === coachId ? styles.wagonActive : ''}`}
                onClick={() => emit({ coachId: item.coach._id, seats: [] })}
              >
                {index + 1}
              </button>
            ))}
            <span className={styles.wagonHint}>
              Нумерация вагонов начинается с головы поезда
            </span>
          </div>

          {selectedCoach && (
            <div className={styles.coachPanel}>
              <div className={styles.coachNumber}>
                <b>{filteredCoaches.indexOf(selectedCoach) + 1}</b>
                <span>вагон</span>
              </div>
              <div className={styles.coachInfo}>
                <p>
                  Мест: <b>{selectedCoach.coach.available_seats}</b>
                </p>
                <p>
                  Стоимость:{' '}
                  <b>{formatPrice(getSeatPrice(selectedCoach.coach))}</b>
                </p>
              </div>
              <div className={styles.coachServices}>
                {selectedCoach.coach.have_air_conditioning && (
                  <ConditionerIcon />
                )}
                {selectedCoach.coach.have_wifi && <WiFiIcon />}
                {selectedCoach.coach.is_linens_included && <BeddingIcon />}
              </div>

              <CoachScheme
                seats={selectedCoach.seats}
                selected={selectedSeats}
              />

              <div className={styles.seatPicker}>
                <p className={styles.note}>
                  Временный выбор мест (интерактивная схема будет позже). Нужно
                  мест: {seatsNeeded}, выбрано: {selectedSeats.length}.
                </p>
                <div className={styles.seatButtons}>
                  {selectedCoach.seats
                    .filter((seat) => seat.available)
                    .map((seat) => (
                      <button
                        key={seat.index}
                        type="button"
                        className={`${styles.seatButton} ${
                          selectedSeats.includes(seat.index)
                            ? styles.seatButtonActive
                            : ''
                        }`}
                        onClick={() => toggleSeat(seat.index)}
                      >
                        {seat.index}
                      </button>
                    ))}
                </div>
              </div>

              <p className={styles.directionTotal}>
                Стоимость: <b>{formatPrice(booking?.seatsPrice ?? 0)}</b>
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  )
}

export function SeatsPage() {
  useDocumentTitle('Выбор мест')
  const navigate = useNavigate()
  const { route, departure, setDeparture, arrival, setArrival, setPassengers } =
    useBooking()

  if (!route) {
    return (
      <div className={`container ${styles.empty}`}>
        <p>Сначала выберите маршрут на странице поиска.</p>
        <Link to="/search">Перейти к поиску</Link>
      </div>
    )
  }

  const directions: { direction: RouteDirection; reverse: boolean }[] = [
    { direction: route.departure, reverse: false },
  ]
  if (route.arrival)
    directions.push({ direction: route.arrival, reverse: true })

  const bookings: Record<string, DirectionBooking | null> = {
    [route.departure._id]: departure,
  }
  if (route.arrival) bookings[route.arrival._id] = arrival

  const isComplete = directions.every(({ direction }) => {
    const booking = bookings[direction._id]
    if (!booking || !booking.coachId) return false
    return (
      booking.seats.length ===
      booking.ticketsCount.adults + booking.ticketsCount.children
    )
  })

  function handleNext() {
    if (!departure) return
    setDeparture(departure)
    if (route?.arrival) setArrival(arrival)

    const totalSeats =
      departure.ticketsCount.adults + departure.ticketsCount.children
    setPassengers(
      Array.from({ length: totalSeats }, (_, index) => ({
        id: `passenger-${index + 1}`,
        type: index < departure.ticketsCount.adults ? 'adult' : 'child',
        lastName: '',
        firstName: '',
        patronymic: '',
        gender: 'male',
        birthday: null,
        limitedMobility: false,
        documentType:
          index < departure.ticketsCount.adults ? 'passport' : 'birth_cert',
        docSeries: '',
        docNumber: '',
        confirmed: false,
      })),
    )
    navigate('/booking/passengers')
  }

  return (
    <div className={`container ${styles.content}`}>
      <div className={styles.main}>
        <h2 className={styles.title}>Выбор мест</h2>
        {directions.map(({ direction, reverse }) => (
          <DirectionSection
            key={direction._id}
            direction={direction}
            reverse={reverse}
            booking={bookings[direction._id]}
            onChange={(next) =>
              direction._id === route.departure._id
                ? setDeparture(next)
                : setArrival(next)
            }
          />
        ))}
        <div className={styles.actions}>
          <Button uppercase disabled={!isComplete} onClick={handleNext}>
            Далее
          </Button>
        </div>
      </div>
      <aside className={styles.side}>
        <LastTickets />
      </aside>
    </div>
  )
}
