import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import { useClickOutside } from '../../hooks/useClickOutside'
import { Calendar } from '../Calendar/Calendar'
import CalendarIcon from '../../assets/icons/Calendar.svg?react'
import styles from './DateInput.module.css'

interface DateInputProps {
  value: Date | null
  onChange: (date: Date | null) => void
  minDate?: Date
  placeholder?: string
  invalid?: boolean
  className?: string
  buttonClassName?: string
  showIcon?: boolean
}

function formatInputDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = String(date.getFullYear()).slice(-2)
  return `${day}/${month}/${year}`
}

export function DateInput({
  value,
  onChange,
  minDate,
  placeholder = 'ДД/ММ/ГГ',
  invalid = false,
  className,
  buttonClassName,
  showIcon = true,
}: DateInputProps) {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useClickOutside<HTMLDivElement>(() => setIsOpen(false))

  function handleSelect(date: Date) {
    onChange(date)
    setIsOpen(false)
  }

  function handleClear() {
    onChange(null)
    setIsOpen(false)
  }

  function handleToggle() {
    setIsOpen((open) => !open)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleToggle()
    }
  }

  const inputClasses = [
    styles.input,
    invalid && styles.invalid,
    buttonClassName,
    !value && styles.placeholderShown,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      ref={rootRef}
      className={[
        styles.dateInput,
        !showIcon && styles.noIcon,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div
        role="button"
        tabIndex={0}
        className={inputClasses}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <span>{value ? formatInputDate(value) : placeholder}</span>
        {showIcon && <CalendarIcon className={styles.icon} />}
      </div>

      {value && (
        <button
          type="button"
          className={styles.clear}
          onClick={handleClear}
          aria-label="Очистить дату"
        >
          ×
        </button>
      )}

      {isOpen && (
        <div className={styles.dropdown}>
          <Calendar value={value} onChange={handleSelect} minDate={minDate} />
        </div>
      )}
    </div>
  )
}
