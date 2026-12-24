import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useBooking } from '../../hooks/useBooking'
import { fetchRoutes } from '../../services/api'
import type { RouteItem, RoutesResponse, RoutesSort } from '../../types/api'
import { fromApiDate } from '../../utils/format'
import { createDefaultFilters, filtersToParams } from '../../utils/filters'
import type { FiltersState } from '../../utils/filters'
import { FiltersSidebar } from '../../components/FiltersSidebar/FiltersSidebar'
import { SearchBanner } from '../../components/SearchBanner/SearchBanner'
import { Stepper } from '../../components/Stepper/Stepper'
import { SortSelect } from '../../components/SortSelect/SortSelect'
import { RouteCard } from '../../components/RouteCard/RouteCard'
import { LastTickets } from '../../components/LastTickets/LastTickets'
import { Loader } from '../../components/Loader/Loader'
import { Pagination } from '../../components/Pagination/Pagination'
import styles from './SearchPage.module.css'

const sortOptions: { value: RoutesSort; label: string }[] = [
  { value: 'date', label: 'времени' },
  { value: 'price', label: 'стоимости' },
  { value: 'duration', label: 'длительности' },
]

const limitOptions = [5, 10, 20]

export function SearchPage() {
  useDocumentTitle('Поиск билетов')
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const {
    setRoute,
    setDeparture,
    setArrival,
    searchFilters,
    setSearchFilters,
    filtersUrlKey,
    setFiltersUrlKey,
    setLastSearch,
  } = useBooking()

  const fromCityId = searchParams.get('from_city_id')
  const toCityId = searchParams.get('to_city_id')
  const dateStartParam = searchParams.get('date_start')
  const dateEndParam = searchParams.get('date_end')
  const urlKey = searchParams.toString()

  const filters =
    searchFilters ??
    createDefaultFilters(fromApiDate(dateStartParam), fromApiDate(dateEndParam))

  const [prevUrlKey, setPrevUrlKey] = useState(urlKey)
  const [sort, setSort] = useState<RoutesSort>('date')
  const [limit, setLimit] = useState(5)
  const [page, setPage] = useState(1)
  const [data, setData] = useState<RoutesResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [hasError, setHasError] = useState(false)

  if (urlKey !== prevUrlKey) {
    setPrevUrlKey(urlKey)
    setPage(1)
  }

  useEffect(() => {
    if (filtersUrlKey === urlKey) return

    const timer = setTimeout(() => {
      setSearchFilters(
        createDefaultFilters(
          fromApiDate(dateStartParam),
          fromApiDate(dateEndParam),
        ),
      )
      setFiltersUrlKey(urlKey)
    }, 0)

    return () => clearTimeout(timer)
  }, [
    urlKey,
    filtersUrlKey,
    dateStartParam,
    dateEndParam,
    setSearchFilters,
    setFiltersUrlKey,
  ])

  useEffect(() => {
    if (!fromCityId || !toCityId) return

    let cancelled = false

    const timer = setTimeout(() => {
      if (cancelled) return
      setIsLoading(true)
      setHasError(false)

      fetchRoutes({
        from_city_id: fromCityId,
        to_city_id: toCityId,
        ...filtersToParams(filters),
        sort,
        limit,
        offset: (page - 1) * limit,
      })
        .then((result) => {
          if (!cancelled) setData(result)
        })
        .catch(() => {
          if (!cancelled) setHasError(true)
        })
        .finally(() => {
          if (!cancelled) setIsLoading(false)
        })
    }, 0)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [fromCityId, toCityId, filters, sort, limit, page])

  function handleFiltersChange(next: FiltersState) {
    setSearchFilters(next)
    setPage(1)
  }

  function handleSortChange(next: RoutesSort) {
    setSort(next)
    setPage(1)
  }

  function handleLimitChange(next: number) {
    setLimit(next)
    setPage(1)
  }

  function handleSelectRoute(route: RouteItem) {
    setRoute(route)
    setDeparture(null)
    setArrival(null)
    setLastSearch(`?${urlKey}`)
    navigate('/booking/seats')
  }

  const totalPages = data ? Math.max(1, Math.ceil(data.total_count / limit)) : 1

  return (
    <>
      <SearchBanner />
      <Stepper currentStep={1} />
      <div className={`container ${styles.content}`}>
        <div className={styles.sideColumn}>
          <FiltersSidebar value={filters} onChange={handleFiltersChange} />
          <LastTickets />
        </div>

        <div className={styles.results}>
          {!fromCityId || !toCityId ? (
            <p className={styles.message}>
              Укажите направление в форме поиска, чтобы увидеть билеты.
            </p>
          ) : isLoading ? (
            <Loader />
          ) : hasError ? (
            <p className={styles.message}>
              Не удалось загрузить билеты. Попробуйте позже.
            </p>
          ) : data && data.items.length > 0 ? (
            <>
              <div className={styles.toolbar}>
                <span className={styles.found}>найдено {data.total_count}</span>
                <div className={styles.toolbarControls}>
                  <SortSelect
                    options={sortOptions}
                    value={sort}
                    onChange={handleSortChange}
                  />
                  <span className={styles.limitLabel}>показывать по:</span>
                  <div className={styles.limitOptions}>
                    {limitOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        className={`${styles.limitOption} ${option === limit ? styles.limitActive : ''}`}
                        onClick={() => handleLimitChange(option)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className={styles.cards}>
                {data.items.map((route) => (
                  <RouteCard
                    key={route.departure._id}
                    route={route}
                    onSelect={() => handleSelectRoute(route)}
                  />
                ))}
              </div>

              {totalPages > 1 && (
                <div className={styles.pagination}>
                  <Pagination
                    currentPage={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                  />
                </div>
              )}
            </>
          ) : (
            <p className={styles.message}>
              По вашему запросу ничего не найдено.
            </p>
          )}
        </div>
      </div>
    </>
  )
}
