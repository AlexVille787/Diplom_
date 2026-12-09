import { useEffect, useState } from 'react'
import { useClickOutside } from '../../hooks/useClickOutside'
import styles from './SortSelect.module.css'

interface SortOption<T> {
  value: T
  label: string
}

interface SortSelectProps<T extends string> {
  options: SortOption<T>[]
  value: T
  onChange: (value: T) => void
  label?: string
  className?: string
}

export function SortSelect<T extends string>({
  options,
  value,
  onChange,
  label = 'сортировать по:',
  className,
}: SortSelectProps<T>) {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useClickOutside<HTMLDivElement>(() => setIsOpen(false))

  const current = options.find((option) => option.value === value)
  const restOptions = options.filter((option) => option.value !== value)

  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  function handleSelect(nextValue: T) {
    onChange(nextValue)
    setIsOpen(false)
  }

  return (
    <div
      ref={rootRef}
      className={[styles.sortSelect, className].filter(Boolean).join(' ')}
    >
      <span className={styles.label}>{label}</span>
      <button
        type="button"
        className={styles.value}
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        {current?.label ?? value}
      </button>

      {isOpen && (
        <ul className={styles.dropdown} role="listbox">
          {restOptions.map((option) => (
            <li key={option.value}>
              <button
                type="button"
                className={styles.option}
                role="option"
                aria-selected={false}
                onClick={() => handleSelect(option.value)}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
