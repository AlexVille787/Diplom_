import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useBooking } from '../../hooks/useBooking'
import { createOrder } from '../../services/api'
import type { OrderDirection, OrderRequest } from '../../types/api'
import type { DirectionBooking, PassengerData } from '../../types/booking'
import { toApiDate } from '../../utils/format'
import { Button } from '../../components/Button/Button'
import { RouteCard } from '../../components/RouteCard/RouteCard'
import { TripDetails } from '../../components/TripDetails/TripDetails'
import { Loader } from '../../components/Loader/Loader'
import HumanIcon from '../../assets/icons/CircleHuman.svg?react'
import CircleCheckIcon from '../../assets/icons/CircleCheck.svg?react'
import styles from './BookingSteps.module.css'

function buildOrderDirection(
  booking: DirectionBooking,
  passengers: PassengerData[],
): OrderDirection {
  const seatPassengers = passengers.slice(0, booking.seats.length)
  return {
    route_direction_id: booking.directionId,
    seats: booking.seats.map((seatNumber, index) => {
      const passenger = seatPassengers[index]
      return {
        coach_id: booking.coachId ?? '',
        seat_number: seatNumber,
        is_child: passenger?.type === 'child',
        include_children_seat: false,
        person_info: {
          is_adult: passenger?.type !== 'child',
          first_name: passenger?.firstName ?? '',
          last_name: passenger?.lastName ?? '',
          patronymic: passenger?.patronymic ?? '',
          gender: passenger?.gender === 'male',
          birthday: passenger?.birthday ? toApiDate(passenger.birthday) : '',
          document_type:
            passenger?.documentType === 'birth_cert'
              ? 'Свидетельство о рождении'
              : 'Паспорт РФ',
          document_data:
            `${passenger?.docSeries ?? ''} ${passenger?.docNumber ?? ''}`.trim(),
        },
      }
    }),
  }
}

export function ReviewPage() {
  useDocumentTitle('Проверка')
  const navigate = useNavigate()
  const {
    route,
    departure,
    arrival,
    passengers,
    contact,
    paymentMethod,
    resetBooking,
  } = useBooking()
  const [isSending, setIsSending] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [isDone, setIsDone] = useState(false)

  if (!route || !departure) {
    return (
      <div className={`container ${styles.empty}`}>
        <p>Сначала выберите маршрут и места.</p>
        <Link to="/search">Перейти к поиску</Link>
      </div>
    )
  }

  if (isDone) {
    return (
      <div className={`container ${styles.success}`}>
        <CircleCheckIcon className={styles.successIcon} />
        <h2 className={styles.successTitle}>Заказ оформлен!</h2>
        <p>
          Билеты отправлены на {contact.email}. Номер заказа придёт в
          подтверждающем письме.
        </p>
        <Button
          uppercase
          onClick={() => {
            resetBooking()
            navigate('/')
          }}
        >
          На главную
        </Button>
      </div>
    )
  }

  if (isSending) {
    return <Loader text="Оформление заказа" />
  }

  function handleConfirm() {
    if (!route || !departure) return

    const order: OrderRequest = {
      user: {
        first_name: contact.firstName,
        last_name: contact.lastName,
        patronymic: contact.patronymic,
        phone: contact.phone,
        email: contact.email,
        payment_method: paymentMethod,
      },
      departure: buildOrderDirection(departure, passengers),
    }
    if (route.arrival && arrival) {
      order.arrival = buildOrderDirection(arrival, passengers)
    }

    setIsSending(true)
    setHasError(false)
    createOrder(order)
      .then(() => setIsDone(true))
      .catch(() => setHasError(true))
      .finally(() => setIsSending(false))
  }

  return (
    <div className={`container ${styles.content}`}>
      <aside className={styles.side}>
        <TripDetails />
      </aside>
      <div className={styles.main}>
        <section className={styles.block}>
          <header className={styles.blockHeader}>
            <h3 className={styles.blockTitle}>Поезд</h3>
          </header>
          <div className={styles.blockBody}>
            <RouteCard
              route={route}
              onSelect={() => navigate('/booking/seats')}
              selectLabel="Изменить"
            />
          </div>
        </section>

        <section className={styles.block}>
          <header className={styles.blockHeader}>
            <h3 className={styles.blockTitle}>Пассажиры</h3>
          </header>
          <div className={styles.blockBody}>
            {passengers.map((passenger) => (
              <div key={passenger.id} className={styles.passengerRow}>
                <HumanIcon className={styles.passengerIcon} />
                <div className={styles.passengerInfo}>
                  <span className={styles.passengerName}>
                    {passenger.lastName} {passenger.firstName}{' '}
                    {passenger.patronymic}
                  </span>
                  <span>
                    {passenger.type === 'adult' ? 'Взрослый' : 'Детский'} · Пол:{' '}
                    {passenger.gender === 'male' ? 'мужской' : 'женский'} · Дата
                    рождения:{' '}
                    {passenger.birthday ? toApiDate(passenger.birthday) : '—'}
                  </span>
                  <span>
                    {passenger.documentType === 'passport'
                      ? 'Паспорт РФ'
                      : 'Свидетельство о рождении'}{' '}
                    {passenger.docSeries} {passenger.docNumber}
                  </span>
                </div>
              </div>
            ))}
            <div className={styles.actions}>
              <Button
                variant="secondary"
                onClick={() => navigate('/booking/passengers')}
              >
                Изменить
              </Button>
            </div>
          </div>
        </section>

        <section className={styles.block}>
          <header className={styles.blockHeader}>
            <h3 className={styles.blockTitle}>Способ оплаты</h3>
          </header>
          <div className={styles.blockBody}>
            <p>{paymentMethod === 'online' ? 'Онлайн' : 'Наличными'}</p>
            <div className={styles.actions}>
              <Button
                variant="secondary"
                onClick={() => navigate('/booking/payment')}
              >
                Изменить
              </Button>
            </div>
          </div>
        </section>

        {hasError && (
          <p className={styles.errorText}>
            Не удалось оформить заказ. Попробуйте ещё раз.
          </p>
        )}

        <div className={styles.actions}>
          <Button uppercase onClick={handleConfirm}>
            Подтвердить
          </Button>
        </div>
      </div>
    </div>
  )
}
