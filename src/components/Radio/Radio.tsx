import styles from './Radio.module.css'

interface RadioProps {
  checked: boolean
  onChange: () => void
  label: string
  name: string
}

export function Radio({ checked, onChange, label, name }: RadioProps) {
  return (
    <label className={styles.radio}>
      <input
        type="radio"
        className={styles.input}
        name={name}
        checked={checked}
        onChange={onChange}
      />
      <span className={styles.box} />
      <span className={styles.label}>{label}</span>
    </label>
  )
}
