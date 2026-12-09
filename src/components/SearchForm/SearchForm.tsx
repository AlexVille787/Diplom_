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

export function SearchForm() {
  const navigate = useNavigate()
  const [fromCity, setFromCity] = useState<City | null>(null)
  const [toCity, setToCity] = useState<City | null>(null)
  const [dateStart, setDateStart] = useState<Date | null>(null)
  const [dateEnd, setDateEnd] = useState<Date | null>(null)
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
      date_start: toApiDate(dateStart),
      date_end: toApiDate(dateEnd),
    })
    navigate(`/search?${params.toString()}`)
  }

  return (
    <form className={styles.searchForm} onSubmit={handleSubmit} noValidate>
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
          <DateInput
            value={dateEnd}
            onChange={setDateEnd}
            minDate={dateStart ?? new Date()}
            invalid={showErrors && !dateEnd}
            className={styles.field}
          />
        </div>
      </fieldset>

      <div className={styles.actions}>
        <Button type="submit" uppercase>
          Найти билеты
        </Button>
      </div>
    </form>
  )
}
