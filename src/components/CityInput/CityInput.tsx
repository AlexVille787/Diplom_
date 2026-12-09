import { useEffect, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { useClickOutside } from '../../hooks/useClickOutside'
import type { City } from '../../types/api'
import styles from './CityInput.module.css'

interface CityInputProps {
  value: City | null
  onChange: (city: City | null) => void
  fetchCities: (query: string) => Promise<City[]>
  placeholder?: string
  icon?: ReactNode
  invalid?: boolean
  className?: string
}

export function CityInput({
  value,
  onChange,
  fetchCities,
  placeholder,
  icon,
  invalid = false,
  className,
}: CityInputProps) {
  const [query, setQuery] = useState(value?.name ?? '')
  const [prevValue, setPrevValue] = useState(value)
  const [isOpen, setIsOpen] = useState(false)
  const [cities, setCities] = useState<City[] | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [highlighted, setHighlighted] = useState(-1)
  const rootRef = useClickOutside<HTMLDivElement>(() => setIsOpen(false))

  if (value !== prevValue) {
    setPrevValue(value)
    setQuery(value?.name ?? '')
  }

  useEffect(() => {
    if (!isOpen) return

    let cancelled = false

    const timer = setTimeout(() => {
      if (cancelled) return
      setIsLoading(true)

      fetchCities(query)
        .then((result) => {
          if (cancelled) return
          setCities(result)
          setHighlighted(-1)
        })
        .catch(() => {
          if (!cancelled) setCities([])
        })
        .finally(() => {
          if (!cancelled) setIsLoading(false)
        })
    }, 300)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [query, isOpen, fetchCities])

  function selectCity(city: City) {
    onChange(city)
    setQuery(city.name)
    setIsOpen(false)
  }

  function handleInputChange(text: string) {
    setQuery(text)
    setIsOpen(true)
    if (value) {
      onChange(null)
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (!isOpen || !cities) return

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setHighlighted((index) => Math.min(index + 1, cities.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setHighlighted((index) => Math.max(index - 1, -1))
    } else if (
      event.key === 'Enter' &&
      highlighted >= 0 &&
      cities[highlighted]
    ) {
      event.preventDefault()
      selectCity(cities[highlighted])
    } else if (event.key === 'Escape') {
      setIsOpen(false)
    }
  }

  const optionClasses = (index: number) =>
    [styles.option, index === highlighted && styles.highlighted]
      .filter(Boolean)
      .join(' ')

  const inputClasses = [
    styles.input,
    icon && styles.withIcon,
    invalid && styles.invalid,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      ref={rootRef}
      className={[styles.cityInput, className].filter(Boolean).join(' ')}
    >
      <input
        type="text"
        className={inputClasses}
        value={query}
        placeholder={placeholder}
        onChange={(event) => handleInputChange(event.target.value)}
        onFocus={() => setIsOpen(true)}
        onKeyDown={handleKeyDown}
        role="combobox"
        aria-expanded={isOpen}
        aria-autocomplete="list"
      />
      {icon && <span className={styles.icon}>{icon}</span>}

      {isOpen && (
        <ul className={styles.dropdown} role="listbox">
          {(isLoading || cities === null) && (
            <li className={styles.status}>Загрузка…</li>
          )}
          {!isLoading && cities !== null && cities.length === 0 && (
            <li className={styles.status}>Ничего не найдено</li>
          )}
          {!isLoading &&
            cities?.map((city, index) => (
              <li key={city._id}>
                <button
                  type="button"
                  className={optionClasses(index)}
                  role="option"
                  aria-selected={city._id === value?._id}
                  onMouseEnter={() => setHighlighted(index)}
                  onClick={() => selectCity(city)}
                >
                  {city.name}
                </button>
              </li>
            ))}
        </ul>
      )}
    </div>
  )
}
