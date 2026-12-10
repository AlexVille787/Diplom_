import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useBooking } from '../../hooks/useBooking'
import { formatPrice } from '../../utils/format'
import { Button } from '../../components/Button/Button'
import EmailTicketIcon from '../../assets/icons/EmailTicket.svg?react'
import TicketsIcon from '../../assets/icons/Tickets.svg?react'
import ControllerIcon from '../../assets/icons/Controller.svg?react'
import StarIcon from '../../assets/icons/Star.svg?react'
import FilledStarIcon from '../../assets/icons/FilledStar.svg?react'
import styles from './SuccessPage.module.css'

const steps = [
  { Icon: EmailTicketIcon, text: 'билеты будут отправлены на ваш e-mail' },
  { Icon: TicketsIcon, text: 'распечатайте и сохраните билеты до даты поезда' },
  { Icon: ControllerIcon, text: 'предъявите распечатанные билеты при посадке' },
]

export function SuccessPage() {
  useDocumentTitle('Заказ оформлен')
  const navigate = useNavigate()
  const location = useLocation()
  const { departure, arrival, contact, resetBooking } = useBooking()
  const [rating, setRating] = useState(0)

  const orderId = (location.state as { orderId?: string | number } | null)
    ?.orderId

  const total = (departure?.seatsPrice ?? 0) + (arrival?.seatsPrice ?? 0)
  const customerName = [contact.firstName, contact.patronymic]
    .filter(Boolean)
    .join(' ')

  function handleHome() {
    resetBooking()
    navigate('/')
  }

  return (
    <>
      <section className={styles.banner}>
        <div className="container">
          <h1 className={styles.bannerTitle}>Благодарим Вас за заказ!</h1>
        </div>
      </section>

      <div className={`container ${styles.cardWrap}`}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.orderNumber}>
              №Заказа <b>{orderId ?? '—'}</b>
            </span>
            <span className={styles.orderSum}>
              сумма <b>{formatPrice(total)}</b>
            </span>
          </div>

          <ul className={styles.steps}>
            {steps.map(({ Icon, text }) => (
              <li key={text} className={styles.step}>
                <Icon className={styles.stepIcon} />
                <p className={styles.stepText}>{text}</p>
              </li>
            ))}
          </ul>

          <div className={styles.cardBody}>
            <h2 className={styles.greeting}>
              {customerName ? `${customerName}!` : 'Благодарим вас!'}
            </h2>
            <p>
              Ваш заказ успешно оформлен.
              <br />В ближайшее время с вами свяжется наш оператор для
              подтверждения.
            </p>
            <p className={styles.thanks}>
              Благодарим Вас за оказанное доверие и желаем приятного
              путешествия!
            </p>
          </div>

          <div className={styles.cardFooter}>
            <div className={styles.rating}>
              <span className={styles.ratingLabel}>Оценить сервис</span>
              <div className={styles.stars}>
                {Array.from({ length: 5 }, (_, index) => {
                  const isFilled = index < rating
                  const Star = isFilled ? FilledStarIcon : StarIcon
                  return (
                    <button
                      key={index}
                      type="button"
                      className={styles.starButton}
                      onClick={() => setRating(index + 1)}
                      aria-label={`Оценка ${index + 1} из 5`}
                    >
                      <Star className={styles.starIcon} />
                    </button>
                  )
                })}
              </div>
            </div>
            <Button
              uppercase
              className={styles.homeButton}
              onClick={handleHome}
            >
              Вернуться на главную
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
