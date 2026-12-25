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
import type {
  DirectionBooking,
  SelectedSeat,
  TicketGroup,
} from '../../types/booking'
import { formatDurationLong, formatPrice, formatTime } from '../../utils/format'
import { createDefaultFilters } from '../../utils/filters'
import {
  childPriceRate,
  wagonClassLabels,
  wagonClassOrder,
} from '../../utils/wagonClass'
import { Button } from '../../components/Button/Button'
import { CoachScheme } from '../../components/CoachScheme/CoachScheme'
import { FiltersSidebar } from '../../components/FiltersSidebar/FiltersSidebar'
import { LastTickets } from '../../components/LastTickets/LastTickets'
import { Loader } from '../../components/Loader/Loader'
import { Tooltip } from '../../components/Tooltip/Tooltip'
import ArrowIcon from '../../assets/icons/Arrow.svg?react'
import TrainIcon from '../../assets/icons/Train.svg?react'
import ClockIcon from '../../assets/icons/Clock.svg?react'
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

type GroupKey = 'adults' | 'children' | 'childrenNoSeat'

const groupLabels: Record<GroupKey, string> = {
  adults: 'Взрослых',
  children: 'Детских',
  childrenNoSeat: 'Детских «без места»',
}

const maxTicketsPerGroup = 5

function emptyGroup(): TicketGroup {
  return { classType: null, coachId: null, seats: [], price: 0 }
}

function emptyBooking(directionId: string): DirectionBooking {
  return {
    directionId,
    adults: emptyGroup(),
    children: emptyGroup(),
    childrenNoSeat: 0,
    seatsPrice: 0,
    adultsPrice: 0,
    childrenPrice: 0,
  }
}

function getSeatPrice(coach: CoachWithSeats['coach']): number {
  return coach.price > 0 ? coach.price : coach.bottom_price || coach.top_price
}

interface DirectionSectionProps {
  direction: RouteDirection
  reverse?: boolean
  booking: DirectionBooking | null
  backPath: string
  onChange: (booking: DirectionBooking) => void
}

function DirectionSection({
  direction,
  reverse,
  booking,
  backPath,
  onChange,
}: DirectionSectionProps) {
  const [coaches, setCoaches] = useState<CoachWithSeats[] | null>(null)
  const [hasError, setHasError] = useState(false)
  const [activeGroup, setActiveGroup] = useState<GroupKey>('adults')

  const value = booking ?? emptyBooking(direction._id)
  const group: TicketGroup =
    activeGroup === 'childrenNoSeat' ? emptyGroup() : value[activeGroup]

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

  const filteredCoaches = (coaches ?? []).filter(
    (item) => !group.classType || item.coach.class_type === group.classType,
  )
  const selectedCoach =
    filteredCoaches.find((item) => item.coach._id === group.coachId) ?? null

  function emitGroup(
    key: 'adults' | 'children',
    partial: Partial<TicketGroup>,
  ) {
    const current = value[key]
    const next: TicketGroup = { ...current, ...partial }
    const coach = filteredCoaches.find(
      (item) => item.coach._id === next.coachId,
    )
    if (coach) {
      const rate = key === 'children' ? childPriceRate : 1
      next.price =
        next.seats.length * Math.round(getSeatPrice(coach.coach) * rate)
    } else {
      next.price = 0
    }
    const adults = key === 'adults' ? next : value.adults
    const children = key === 'children' ? next : value.children
    onChange({
      directionId: direction._id,
      adults,
      children,
      childrenNoSeat: value.childrenNoSeat,
      adultsPrice: adults.price,
      childrenPrice: children.price,
      seatsPrice: adults.price + children.price,
    })
  }

  function toggleSeat(seatNumber: number) {
    const exists = group.seats.some((seat) => seat.seatNumber === seatNumber)
    let seats: SelectedSeat[]
    if (exists) {
      seats = group.seats.filter((seat) => seat.seatNumber !== seatNumber)
    } else {
      if (group.seats.length >= maxTicketsPerGroup) return
      seats = [...group.seats, { coachId: group.coachId ?? '', seatNumber }]
    }
    emitGroup(activeGroup as 'adults' | 'children', { seats })
  }

  const { from, to } = direction
  const availableSeats =
    selectedCoach?.seats.filter((seat) => seat.available) ?? []
  const topCount = availableSeats.filter((seat) => seat.index % 2 === 0).length
  const groupKey = activeGroup as 'adults' | 'children'

  const groupValues: Record<GroupKey, number> = {
    adults: value.adults.seats.length,
    children: value.children.seats.length,
    childrenNoSeat: value.childrenNoSeat,
  }

  return (
    <section className={styles.directionSection}>
      <div className={styles.headRow}>
        <span className={styles.directionBadge}>
          <ArrowIcon
            className={`${styles.badgeArrow} ${reverse ? styles.badgeArrowReverse : ''}`}
          />
        </span>
        <Link to={backPath} className={styles.changeTrain}>
          <span className={styles.changeTrainText}>Выбрать другой поезд</span>
        </Link>
      </div>

      <div className={styles.trainInfo}>
        <div className={styles.trainRoute}>
          <span className={styles.trainCircle}>
            <TrainIcon className={styles.trainIcon} />
          </span>
          <span className={styles.routeText}>
            <b className={styles.trainName}>{direction.train.name}</b>
            <span className={styles.routeCities}>
              {from.city.name} → {to.city.name}
            </span>
          </span>
        </div>
        <div className={styles.tripPoints}>
          <div className={styles.timePoint}>
            <b className={styles.time}>{formatTime(from.datetime)}</b>
            <span className={styles.city}>{from.city.name}</span>
            <span className={styles.station}>
              {from.railway_station_name} вокзал
            </span>
          </div>
          <ArrowIcon
            className={`${styles.infoArrow} ${reverse ? styles.infoArrowReverse : ''}`}
          />
          <div className={styles.timePoint}>
            <b className={styles.time}>{formatTime(to.datetime)}</b>
            <span className={styles.city}>{to.city.name}</span>
            <span className={styles.station}>
              {to.railway_station_name} вокзал
            </span>
          </div>
        </div>
        <div className={styles.tripDuration}>
          <ClockIcon className={styles.clockIcon} />
          <span>{formatDurationLong(direction.duration)}</span>
        </div>
      </div>

      <div className={styles.block}>
        <h3 className={styles.blockTitle}>Количество билетов</h3>
        <div className={styles.ticketBlocks}>
          {(Object.keys(groupLabels) as GroupKey[]).map((key) => {
            const isActive = activeGroup === key
            return (
              <button
                key={key}
                type="button"
                className={`${styles.ticketBlock} ${isActive ? styles.ticketBlockActive : ''}`}
                onClick={() => setActiveGroup(key)}
              >
                <span className={styles.ticketField}>
                  <span>{groupLabels[key]}</span>
                  <span>– {groupValues[key]}</span>
                </span>
                {key === 'adults' && (
                  <span className={styles.ticketHint}>
                    Можно добавить ещё {maxTicketsPerGroup - groupValues.adults}{' '}
                    пассажиров
                  </span>
                )}
                {key === 'children' && groupValues.children > 0 && (
                  <span className={styles.ticketHint}>
                    Можно добавить ещё 3 детей до 10 лет. Свое место в вагоне,
                    как у взрослых, но дешевле в среднем на 50-65%
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {activeGroup === 'childrenNoSeat' ? (
        <div className={styles.block}>
          <p className={styles.note}>
            Детский билет «без места» не требует выбора места в вагоне.
          </p>
          <div className={styles.noSeatControls}>
            <Button
              variant="secondary"
              onClick={() =>
                onChange({
                  ...value,
                  childrenNoSeat: Math.max(0, value.childrenNoSeat - 1),
                })
              }
            >
              −
            </Button>
            <span className={styles.noSeatValue}>{value.childrenNoSeat}</span>
            <Button
              variant="secondary"
              onClick={() =>
                onChange({
                  ...value,
                  childrenNoSeat: Math.min(5, value.childrenNoSeat + 1),
                })
              }
            >
              +
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className={styles.block}>
            <h3 className={styles.blockTitle}>Тип вагона</h3>
            <div className={styles.classGrid}>
              {wagonClassOrder.map((wagonClass) => {
                const Icon = classIcons[wagonClass]
                const available =
                  (direction.available_seats_info[wagonClass] ?? 0) > 0
                const isActive = group.classType === wagonClass
                return (
                  <button
                    key={wagonClass}
                    type="button"
                    className={`${styles.classButton} ${isActive ? styles.classActive : ''}`}
                    disabled={!available}
                    onClick={() =>
                      emitGroup(groupKey, {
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

          {hasError && (
            <p className={styles.note}>Не удалось загрузить вагоны.</p>
          )}
          {!coaches && !hasError && <Loader text="Загрузка вагонов" />}

          {coaches && (
            <div className={styles.block}>
              <div className={styles.wagonBar}>
                <span className={styles.wagonBarLabel}>Вагоны</span>
                {filteredCoaches.map((item, index) => (
                  <button
                    key={item.coach._id}
                    type="button"
                    className={`${styles.wagonNumber} ${item.coach._id === group.coachId ? styles.wagonActive : ''}`}
                    onClick={() =>
                      emitGroup(groupKey, {
                        coachId: item.coach._id,
                        seats: [],
                      })
                    }
                  >
                    {index + 1}
                  </button>
                ))}
                <span className={styles.wagonHint}>
                  Нумерация вагонов начинается с головы поезда
                </span>
              </div>

              {selectedCoach && (
                <>
                  <div className={styles.coachInfo}>
                    <div className={styles.coachBadge}>
                      <b>{filteredCoaches.indexOf(selectedCoach) + 1}</b>
                      <span>вагон</span>
                    </div>
                    <div className={styles.coachData}>
                      <div className={styles.coachColumn}>
                        <p className={styles.coachColTitle}>
                          Места {selectedCoach.coach.available_seats}
                        </p>
                        <p>Верхние {topCount}</p>
                        <p>Нижние {availableSeats.length - topCount}</p>
                      </div>
                      <div className={styles.coachColumn}>
                        <p className={styles.coachColTitle}>Стоимость</p>
                        {selectedCoach.coach.price > 0 ? (
                          <p>{formatPrice(selectedCoach.coach.price)}</p>
                        ) : (
                          <>
                            <p>{formatPrice(selectedCoach.coach.top_price)}</p>
                            <p>
                              {formatPrice(selectedCoach.coach.bottom_price)}
                            </p>
                          </>
                        )}
                      </div>
                      <div className={styles.coachColumn}>
                        <p className={styles.coachColTitle}>Обслуживание ФПК</p>
                        <div className={styles.services}>
                          {selectedCoach.coach.have_air_conditioning && (
                            <Tooltip content="кондиционер">
                              <span className={styles.serviceIcon}>
                                <ConditionerIcon />
                              </span>
                            </Tooltip>
                          )}
                          {selectedCoach.coach.have_wifi && (
                            <Tooltip content="WI-FI">
                              <span className={styles.serviceIcon}>
                                <WiFiIcon />
                              </span>
                            </Tooltip>
                          )}
                          {selectedCoach.coach.is_linens_included && (
                            <Tooltip content="бельё">
                              <span className={styles.serviceIcon}>
                                <BeddingIcon />
                              </span>
                            </Tooltip>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <CoachScheme
                    seats={selectedCoach.seats}
                    selected={group.seats.map((seat) => seat.seatNumber)}
                  />

                  <div className={styles.seatPicker}>
                    <p className={styles.note}>
                      Временный выбор мест (интерактивная схема будет позже).
                      Выбрано: {group.seats.length} из {maxTicketsPerGroup}.
                    </p>
                    <div className={styles.seatButtons}>
                      {selectedCoach.seats
                        .filter((seat) => seat.available)
                        .map((seat) => (
                          <button
                            key={seat.index}
                            type="button"
                            className={`${styles.seatButton} ${
                              group.seats.some(
                                (item) => item.seatNumber === seat.index,
                              )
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
                </>
              )}
            </div>
          )}
        </>
      )}

      <div className={styles.block}>
        <p className={styles.directionTotal}>
          Стоимость: <b>{formatPrice(value.seatsPrice)}</b>
        </p>
      </div>
    </section>
  )
}

export function SeatsPage() {
  useDocumentTitle('Выбор мест')
  const navigate = useNavigate()
  const {
    route,
    departure,
    setDeparture,
    arrival,
    setArrival,
    setPassengers,
    searchFilters,
    setSearchFilters,
    lastSearch,
  } = useBooking()

  if (!route) {
    return (
      <div className={`container ${styles.empty}`}>
        <p>Сначала выберите маршрут на странице поиска.</p>
        <Link to="/search">Перейти к поиску</Link>
      </div>
    )
  }

  const filters = searchFilters ?? createDefaultFilters(null, null)
  const backPath = lastSearch ? `/search${lastSearch}` : '/search'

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
    return !!booking && booking.adults.seats.length > 0
  })

  function handleNext() {
    if (!departure) return
    setDeparture(departure)
    if (route?.arrival) setArrival(arrival)

    const totalSeats =
      departure.adults.seats.length + departure.children.seats.length
    setPassengers(
      Array.from({ length: totalSeats }, (_, index) => ({
        id: `passenger-${index + 1}`,
        type: index < departure.adults.seats.length ? 'adult' : 'child',
        lastName: '',
        firstName: '',
        patronymic: '',
        gender: 'male',
        birthday: null,
        limitedMobility: false,
        documentType:
          index < departure.adults.seats.length ? 'passport' : 'birth_cert',
        docSeries: '',
        docNumber: '',
        confirmed: false,
      })),
    )
    navigate('/booking/passengers')
  }

  return (
    <div className={`container ${styles.content}`}>
      <aside className={styles.side}>
        <FiltersSidebar value={filters} onChange={setSearchFilters} />
        <LastTickets />
      </aside>
      <div className={styles.main}>
        <h2 className={styles.title}>Выбор мест</h2>
        {directions.map(({ direction, reverse }) => (
          <DirectionSection
            key={direction._id}
            direction={direction}
            reverse={reverse}
            booking={bookings[direction._id]}
            backPath={backPath}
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
    </div>
  )
}
