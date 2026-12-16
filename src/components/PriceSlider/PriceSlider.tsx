import type { ChangeEvent } from 'react'
import styles from './PriceSlider.module.css'

interface PriceSliderProps {
  min: number
  max: number
  from: number
  to: number
  step?: number
  showBounds?: boolean
  size?: 'md' | 'sm'
  formatValue?: (value: number) => string
  onChange: (from: number, to: number) => void
}

export function PriceSlider({
  min,
  max,
  from,
  to,
  step = 1,
  showBounds = true,
  size = 'md',
  formatValue = (value: number) => String(value),
  onChange,
}: PriceSliderProps) {
  const clamp = (value: number) => Math.min(max, Math.max(min, value))

  function handleFromChange(event: ChangeEvent<HTMLInputElement>) {
    const next = clamp(Number(event.target.value))
    onChange(Math.min(next, to), to)
  }

  function handleToChange(event: ChangeEvent<HTMLInputElement>) {
    const next = clamp(Number(event.target.value))
    onChange(from, Math.max(next, from))
  }

  const fromPercent = ((from - min) / (max - min)) * 100
  const toPercent = ((to - min) / (max - min)) * 100

  return (
    <div className={styles.sliderWrap}>
      {showBounds && (
        <div className={styles.bounds}>
          <span>от</span>
          <span>до</span>
        </div>
      )}

      <div className={`${styles.slider} ${size === 'sm' ? styles.sliderSm : ''}`}>
        <div className={styles.track} />
        <div
          className={styles.fill}
          style={{ left: `${fromPercent}%`, width: `${toPercent - fromPercent}%` }}
        />
        <input
          type="range"
          className={`${styles.range} ${styles.rangeFrom}`}
          min={min}
          max={max}
          step={step}
          value={from}
          onChange={handleFromChange}
          aria-label="Цена от"
        />
        <input
          type="range"
          className={styles.range}
          min={min}
          max={max}
          step={step}
          value={to}
          onChange={handleToChange}
          aria-label="Цена до"
        />
      </div>

      <div className={`${styles.values} ${size === 'sm' ? styles.valuesSm : ''}`}>
        <span className={styles.value} style={{ left: `${fromPercent}%` }}>
          {formatValue(from)}
        </span>
        {to < max && (
          <span className={styles.value} style={{ left: `${toPercent}%` }}>
            {formatValue(to)}
          </span>
        )}
        <span className={styles.maxValue}>{formatValue(max)}</span>
      </div>
    </div>
  )
}
