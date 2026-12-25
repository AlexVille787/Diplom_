import { useState } from 'react'
import type { PassengerData } from '../../types/booking'
import { validatePassenger } from '../../utils/validatePassenger'
import { Button } from '../../components/Button/Button'
import { DateInput } from '../../components/DateInput/DateInput'
import CircleMinusIcon from '../../assets/icons/CircleMinus.svg?react'
import styles from './PassengerCard.module.css'

interface PassengerCardProps {
  passenger: PassengerData
  index: number
  onChange: (passenger: PassengerData) => void
  onRemove: () => void
  showErrors?: boolean
}

export function PassengerCard({
  passenger,
  index,
  onChange,
  onRemove,
  showErrors = false,
}: PassengerCardProps) {
  const [touched, setTouched] = useState(false)
  const [collapsed, setCollapsed] = useState(passenger.confirmed)

  const errors = validatePassenger(passenger)
  const errorsVisible = (touched || showErrors) && errors.length > 0

  const patch = (partial: Partial<PassengerData>) => {
    onChange({ ...passenger, ...partial, confirmed: false })
  }

  function handleConfirm() {
    setTouched(true)
    if (errors.length === 0) {
      onChange({ ...passenger, confirmed: true })
      setCollapsed(true)
    }
  }

  return (
    <section className={styles.card}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <button
            type="button"
            className={styles.collapseButton}
            onClick={() => setCollapsed((value) => !value)}
            aria-label={collapsed ? 'Развернуть' : 'Свернуть'}
          >
            <CircleMinusIcon className={styles.collapseIcon} />
          </button>
          <h3 className={styles.headerTitle}>Пассажир {index + 1}</h3>
        </div>
        <button
          type="button"
          className={styles.removeButton}
          onClick={onRemove}
          aria-label="Удалить пассажира"
        >
          ×
        </button>
      </header>

      {!collapsed && (
        <div className={styles.body}>
          <div className={styles.row}>
            <div className={`${styles.field} ${styles.typeField}`}>
              <select
                className={styles.input}
                value={passenger.type}
                onChange={(event) =>
                  patch({
                    type: event.target.value as PassengerData['type'],
                    documentType:
                      event.target.value === 'child'
                        ? 'birth_cert'
                        : 'passport',
                  })
                }
              >
                <option value="adult">Взрослый</option>
                <option value="child">Детский</option>
              </select>
            </div>
          </div>

          <div className={styles.row}>
            <label className={styles.field}>
              <span className={styles.label}>Фамилия</span>
              <input
                className={styles.input}
                value={passenger.lastName}
                onChange={(event) => patch({ lastName: event.target.value })}
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>Имя</span>
              <input
                className={styles.input}
                value={passenger.firstName}
                onChange={(event) => patch({ firstName: event.target.value })}
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>Отчество</span>
              <input
                className={styles.input}
                value={passenger.patronymic}
                onChange={(event) => patch({ patronymic: event.target.value })}
              />
            </label>
          </div>

          <div className={styles.row}>
            <div className={`${styles.field} ${styles.genderField}`}>
              <span className={styles.label}>Пол</span>
              <div className={styles.genderToggle}>
                <button
                  type="button"
                  className={`${styles.genderButton} ${passenger.gender === 'male' ? styles.genderActive : ''}`}
                  onClick={() => patch({ gender: 'male' })}
                >
                  М
                </button>
                <button
                  type="button"
                  className={`${styles.genderButton} ${passenger.gender === 'female' ? styles.genderActive : ''}`}
                  onClick={() => patch({ gender: 'female' })}
                >
                  Ж
                </button>
              </div>
            </div>
            <div className={`${styles.field} ${styles.birthdayField}`}>
              <span className={styles.label}>Дата рождения</span>
              <DateInput
                value={passenger.birthday}
                onChange={(birthday) => patch({ birthday })}
                placeholder="ДД/ММ/ГГ"
                showIcon={false}
              />
            </div>
          </div>

          <label className={styles.checkbox}>
            <input
              type="checkbox"
              checked={passenger.limitedMobility}
              onChange={(event) =>
                patch({ limitedMobility: event.target.checked })
              }
            />
            ограниченная подвижность
          </label>

          <hr className={styles.separator} />

          <div className={styles.row}>
            <label className={styles.field}>
              <span className={styles.label}>Тип документа</span>
              <select
                className={styles.input}
                value={passenger.documentType}
                onChange={(event) =>
                  patch({
                    documentType: event.target
                      .value as PassengerData['documentType'],
                  })
                }
              >
                <option value="passport">Паспорт РФ</option>
                <option value="birth_cert">Свидетельство о рождении</option>
              </select>
            </label>
            {passenger.documentType === 'passport' && (
              <label className={styles.field}>
                <span className={styles.label}>Серия</span>
                <input
                  className={styles.input}
                  placeholder="_ _ _ _"
                  value={passenger.docSeries}
                  onChange={(event) => patch({ docSeries: event.target.value })}
                />
              </label>
            )}
            <label className={styles.field}>
              <span className={styles.label}>Номер</span>
              <input
                className={styles.input}
                placeholder={
                  passenger.documentType === 'passport'
                    ? '_ _ _ _ _ _'
                    : 'VIII-ЫП-123456'
                }
                value={passenger.docNumber}
                onChange={(event) => patch({ docNumber: event.target.value })}
              />
            </label>
          </div>

          {errorsVisible && (
            <div className={styles.errorBlock}>
              {errors.map((error) => (
                <p key={error}>{error}</p>
              ))}
            </div>
          )}

          <div className={styles.cardActions}>
            <Button variant="secondary" onClick={handleConfirm}>
              Следующий пассажир
            </Button>
          </div>
        </div>
      )}

      {collapsed && passenger.confirmed && (
        <div className={styles.doneBlock}>Готово</div>
      )}
    </section>
  )
}
