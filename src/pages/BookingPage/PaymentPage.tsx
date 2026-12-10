import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useBooking } from '../../hooks/useBooking'
import { Button } from '../../components/Button/Button'
import { Radio } from '../../components/Radio/Radio'
import { TripDetails } from '../../components/TripDetails/TripDetails'
import styles from './BookingSteps.module.css'

export function PaymentPage() {
  useDocumentTitle('Оплата')
  const navigate = useNavigate()
  const { route, contact, setContact, paymentMethod, setPaymentMethod } =
    useBooking()
  const [showErrors, setShowErrors] = useState(false)

  if (!route) {
    return (
      <div className={`container ${styles.empty}`}>
        <p>Сначала выберите маршрут и места.</p>
        <Link to="/search">Перейти к поиску</Link>
      </div>
    )
  }

  const isValid =
    contact.lastName.trim() !== '' &&
    contact.firstName.trim() !== '' &&
    contact.patronymic.trim() !== '' &&
    contact.phone.trim() !== '' &&
    /.+@.+\..+/.test(contact.email)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setShowErrors(true)
    if (!isValid) return
    navigate('/booking/review')
  }

  return (
    <form
      className={`container ${styles.content}`}
      onSubmit={handleSubmit}
      noValidate
    >
      <aside className={styles.side}>
        <TripDetails />
      </aside>
      <div className={styles.main}>
        <section className={styles.block}>
          <header className={styles.blockHeader}>
            <h3 className={styles.blockTitle}>Персональные данные</h3>
          </header>
          <div className={styles.blockBody}>
            <div className={styles.fieldRow}>
              <label className={styles.field}>
                <span className={styles.label}>Фамилия</span>
                <input
                  className={styles.input}
                  value={contact.lastName}
                  onChange={(event) =>
                    setContact({ ...contact, lastName: event.target.value })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>Имя</span>
                <input
                  className={styles.input}
                  value={contact.firstName}
                  onChange={(event) =>
                    setContact({ ...contact, firstName: event.target.value })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>Отчество</span>
                <input
                  className={styles.input}
                  value={contact.patronymic}
                  onChange={(event) =>
                    setContact({ ...contact, patronymic: event.target.value })
                  }
                />
              </label>
            </div>
            <div className={styles.fieldRow}>
              <label className={styles.field}>
                <span className={styles.label}>Контактный телефон</span>
                <input
                  className={styles.input}
                  placeholder="+7 ___ ___ __ __"
                  value={contact.phone}
                  onChange={(event) =>
                    setContact({ ...contact, phone: event.target.value })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>E-mail</span>
                <input
                  className={styles.input}
                  placeholder="inbox@gmail.ru"
                  value={contact.email}
                  onChange={(event) =>
                    setContact({ ...contact, email: event.target.value })
                  }
                />
              </label>
            </div>
            {showErrors && !isValid && (
              <p className={styles.errorText}>
                Заполните все поля. Проверьте корректность e-mail.
              </p>
            )}
          </div>
        </section>

        <section className={styles.block}>
          <header className={styles.blockHeader}>
            <h3 className={styles.blockTitle}>Способ оплаты</h3>
          </header>
          <div className={styles.blockBody}>
            <div className={styles.paymentOptions}>
              <Radio
                name="payment"
                label="Онлайн"
                checked={paymentMethod === 'online'}
                onChange={() => setPaymentMethod('online')}
              />
              <p className={styles.paymentHint}>
                Банковской картой · PayPal · Visa QIWI Wallet
              </p>
              <Radio
                name="payment"
                label="Наличными"
                checked={paymentMethod === 'cash'}
                onChange={() => setPaymentMethod('cash')}
              />
            </div>
          </div>
        </section>

        <div className={styles.actions}>
          <Button type="submit" uppercase>
            Купить билеты
          </Button>
        </div>
      </div>
    </form>
  )
}
