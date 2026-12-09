import { useState } from 'react'
import {
  getCalendarGrid,
  isBeforeDay,
  isSameDay,
} from '../../utils/getCalendarGrid'
import { Chevron } from '../Chevron/Chevron'
import styles from './Calendar.module.css'

const monthNames = [
  'Январь',
  'Февраль',
  'Март',
  'Апрель',
  'Май',
  'Июнь',
  'Июль',
  'Август',
  'Сентябрь',
  'Октябрь',
  'Ноябрь',
  'Декабрь',
]

interface CalendarProps {
  value: Date | null
  onChange: (date: Date) => void
  minDate?: Date
  className?: string
}

export function Calendar({
  value,
  onChange,
  minDate,
  className,
}: CalendarProps) {
  const initial = value ?? new Date()
  const [viewYear, setViewYear] = useState(initial.getFullYear())
  const [viewMonth, setViewMonth] = useState(initial.getMonth())

  const weeks = getCalendarGrid(viewYear, viewMonth)

  function shiftMonth(delta: number) {
    const next = new Date(viewYear, viewMonth + delta, 1)
    setViewYear(next.getFullYear())
    setViewMonth(next.getMonth())
  }

  function dayClasses(day: Date): string {
    const dayOfWeek = day.getDay()
    return [
      styles.day,
      day.getMonth() !== viewMonth && styles.outside,
      (dayOfWeek === 0 || dayOfWeek === 6) && styles.weekend,
      value && isSameDay(day, value) && styles.selected,
    ]
      .filter(Boolean)
      .join(' ')
  }

  return (
    <div className={[styles.calendar, className].filter(Boolean).join(' ')}>
      <div className={styles.header}>
        <button
          type="button"
          className={styles.nav}
          onClick={() => shiftMonth(-1)}
          aria-label="Предыдущий месяц"
        >
          <Chevron direction="left" />
        </button>
        <span className={styles.month}>{monthNames[viewMonth]}</span>
        <button
          type="button"
          className={styles.nav}
          onClick={() => shiftMonth(1)}
          aria-label="Следующий месяц"
        >
          <Chevron direction="right" />
        </button>
      </div>

      <div className={styles.grid}>
        {weeks.flat().map((day) => {
          const isDisabled = minDate ? isBeforeDay(day, minDate) : false
          return (
            <button
              key={day.getTime()}
              type="button"
              className={dayClasses(day)}
              disabled={isDisabled}
              onClick={() => onChange(day)}
            >
              {day.getDate()}
            </button>
          )
        })}
      </div>
    </div>
  )
}
