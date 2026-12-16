import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchCities } from '../../services/api'
import { toApiDate } from '../../utils/format'
import type { City } from '../../types/api'
import { Button } from '../Button/Button'
import { CityInput } from '../CityInput/CityInput'
import { DateInput } from '../DateInput/DateInput'
import PointIcon from '../../assets/icons/Point.svg?react'
import ReverseIcon from '../../assets/icons/Reverse.svg?react'
import styles from './SearchForm.module.css'

interface SearchFormDefaults {
  fromCity: City | null
  toCity: City | null
  dateStart: Date | null
  dateEnd: Date | null
}

interface SearchFormProps {
  variant?: 'hero' | 'compact'
  defaults?: Partial<SearchFormDefaults>
}

export function SearchForm({ variant = 'hero', defaults }: SearchFormProps) {
  const navigate = useNavigate()
  const [fromCity, setFromCity] = useState<City | null>(
    defaults?.fromCity ?? null,
  )
  const [toCity, setToCity] = useState<City | null>(defaults?.toCity ?? null)
  const [dateStart, setDateStart] = useState<Date | null>(
    defaults?.dateStart ?? null,
  )
  const [dateEnd, setDateEnd] = useState<Date | null>(defaults?.dateEnd ?? null)
  const [showErrors, setShowErrors] = useState(false)

  function swapCities() {
    setFromCity(toCity)
    setToCity(fromCity)
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setShowErrors(true)

    if (!fromCity || !toCity || !dateStart || !dateEnd) return

    const params = new URLSearchParams({
      from_city_id: fromCity._id,
      to_city_id: toCity._id,
      from_city_name: fromCity.name,
      to_city_name: toCity.name,
      date_start: toApiDate(dateStart),
      date_end: toApiDate(dateEnd),
    })
    navigate(`/search?${params.toString()}`)
  }

  const isCompact = variant === 'compact'
  const formClasses = [styles.searchForm, isCompact && styles.compact]
    .filter(Boolean)
    .join(' ')

  return (
    <form className={formClasses} onSubmit={handleSubmit} noValidate>
      <div className={styles.groups}>
        <fieldset className={styles.group}>
          <legend className={styles.groupTitle}>Направление</legend>
          <div className={styles.row}>
            <CityInput
              value={fromCity}
              onChange={setFromCity}
              fetchCities={fetchCities}
              placeholder="Откуда"
              icon={<PointIcon />}
              invalid={showErrors && !fromCity}
              className={styles.field}
            />
            <button
              type="button"
              className={styles.swap}
              onClick={swapCities}
              aria-label="Поменять города местами"
            >
              <ReverseIcon className={styles.swapIcon} />
            </button>
            <CityInput
              value={toCity}
              onChange={setToCity}
              fetchCities={fetchCities}
              placeholder="Куда"
              icon={<PointIcon />}
              invalid={showErrors && !toCity}
              className={styles.field}
            />
          </div>
        </fieldset>

        <fieldset className={styles.group}>
          <legend className={styles.groupTitle}>Дата</legend>
          <div className={styles.row}>
            <DateInput
              value={dateStart}
              onChange={setDateStart}
              minDate={new Date()}
              invalid={showErrors && !dateStart}
              className={styles.field}
            />
            <span className={styles.swapSpacer} aria-hidden="true" />
            <DateInput
              value={dateEnd}
              onChange={setDateEnd}
              minDate={dateStart ?? new Date()}
              invalid={showErrors && !dateEnd}
              className={styles.field}
            />
          </div>
        </fieldset>
      </div>

      <div className={styles.actions}>
        <Button type="submit" uppercase className={styles.submit}>
          Найти билеты
        </Button>
      </div>
    </form>
  )
}
