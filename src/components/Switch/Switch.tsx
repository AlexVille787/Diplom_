import type { ReactNode } from 'react'
import styles from './Switch.module.css'

interface SwitchProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  icon?: ReactNode
  iconClassName?: string
}

export function Switch({
  checked,
  onChange,
  label,
  icon,
  iconClassName,
}: SwitchProps) {
  return (
    <label className={styles.switch}>
      {icon && (
        <span
          className={[styles.icon, iconClassName].filter(Boolean).join(' ')}
        >
          {icon}
        </span>
      )}
      <span className={styles.label}>{label}</span>
      <input
        type="checkbox"
        className={styles.input}
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className={styles.track}>
        <span className={styles.thumb} />
      </span>
    </label>
  )
}
