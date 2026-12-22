import { useState } from 'react'
import { useClickOutside } from '../../hooks/useClickOutside'
import { Calendar } from '../Calendar/Calendar'
import CalendarIcon from '../../assets/icons/Calendar.svg?react'
import styles from './DateInput.module.css'

interface DateInputProps {
  value: Date | null
  onChange: (date: Date) => void
  minDate?: Date
  placeholder?: string
  invalid?: boolean
  className?: string
  buttonClassName?: string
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
}: DateInputProps) {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useClickOutside<HTMLDivElement>(() => setIsOpen(false))

  function handleSelect(date: Date) {
    onChange(date)
    setIsOpen(false)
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
      className={[styles.dateInput, className].filter(Boolean).join(' ')}
    >
      <button
        type="button"
        className={inputClasses}
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <span>{value ? formatInputDate(value) : placeholder}</span>
        <CalendarIcon className={styles.icon} />
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          <Calendar value={value} onChange={handleSelect} minDate={minDate} />
        </div>
      )}
    </div>
  )
}
