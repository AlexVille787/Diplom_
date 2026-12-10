import { useSearchParams } from 'react-router-dom'
import { fromApiDate } from '../../utils/format'
import { SearchForm } from '../SearchForm/SearchForm'
import styles from './SearchBanner.module.css'

export function SearchBanner() {
  const [searchParams] = useSearchParams()

  const fromCityId = searchParams.get('from_city_id')
  const toCityId = searchParams.get('to_city_id')

  const defaults = {
    fromCity: fromCityId
      ? { _id: fromCityId, name: searchParams.get('from_city_name') ?? '' }
      : null,
    toCity: toCityId
      ? { _id: toCityId, name: searchParams.get('to_city_name') ?? '' }
      : null,
    dateStart: fromApiDate(searchParams.get('date_start')),
    dateEnd: fromApiDate(searchParams.get('date_end')),
  }

  return (
    <section className={styles.banner}>
      <div className="container">
        <SearchForm
          key={searchParams.toString()}
          variant="compact"
          defaults={defaults}
        />
      </div>
    </section>
  )
}
