import styles from './Counter.module.css'

interface CounterProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
}

export function Counter({ value, onChange, min = 0, max = 99 }: CounterProps) {
  return (
    <div className={styles.counter}>
      <input
        type="number"
        className={styles.input}
        value={value}
        min={min}
        max={max}
        onChange={(event) => {
          const next = Number(event.target.value)
          if (!Number.isNaN(next)) {
            onChange(Math.min(max, Math.max(min, next)))
          }
        }}
      />
      <div className={styles.buttons}>
        <button
          type="button"
          className={styles.button}
          onClick={() => onChange(Math.min(max, value + 1))}
          aria-label="Увеличить"
        >
          +
        </button>
        <button
          type="button"
          className={styles.button}
          onClick={() => onChange(Math.max(min, value - 1))}
          aria-label="Уменьшить"
        >
          −
        </button>
      </div>
    </div>
  )
}
