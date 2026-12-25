import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useBooking } from '../../hooks/useBooking'
import { validatePassenger } from '../../utils/validatePassenger'
import { Button } from '../../components/Button/Button'
import { TripDetails } from '../../components/TripDetails/TripDetails'
import { PassengerCard } from './PassengerCard'
import styles from './BookingSteps.module.css'

export function PassengersPage() {
  useDocumentTitle('Пассажиры')
  const navigate = useNavigate()
  const { route, departure, passengers, setPassengers } = useBooking()
  const [attempted, setAttempted] = useState(false)

  if (!route || !departure) {
    return (
      <div className={`container ${styles.empty}`}>
        <p>Сначала выберите маршрут и места.</p>
        <Link to="/search">Перейти к поиску</Link>
      </div>
    )
  }

  function updatePassenger(index: number, next: (typeof passengers)[number]) {
    setPassengers(passengers.map((item, i) => (i === index ? next : item)))
  }

  function removePassenger(index: number) {
    setPassengers(passengers.filter((_, i) => i !== index))
  }

  function handleNext() {
    const validated = passengers.map((passenger) => ({
      ...passenger,
      confirmed: validatePassenger(passenger).length === 0,
    }))
    setPassengers(validated)

    if (
      validated.length > 0 &&
      validated.every((passenger) => passenger.confirmed)
    ) {
      navigate('/booking/payment')
    } else {
      setAttempted(true)
    }
  }

  return (
    <div className={`container ${styles.content}`}>
      <aside className={styles.side}>
        <TripDetails />
      </aside>
      <div className={styles.main}>
        <div className={styles.cards}>
          {passengers.map((passenger, index) => (
            <PassengerCard
              key={passenger.id}
              passenger={passenger}
              index={index}
              onChange={(next) => updatePassenger(index, next)}
              onRemove={() => removePassenger(index)}
              showErrors={attempted && !passenger.confirmed}
            />
          ))}
        </div>
        <div className={styles.actions}>
          <Button uppercase onClick={handleNext}>
            Далее
          </Button>
        </div>
      </div>
    </div>
  )
}
