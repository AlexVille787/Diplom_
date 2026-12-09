import { optionIcons, wagonOptionLabels } from './wagonOptions'
import type { WagonOption } from './wagonOptions'
import styles from './OptionIcon.module.css'

export type { WagonOption } from './wagonOptions'

type OptionIconState = 'default' | 'selected' | 'included'

interface OptionIconProps {
  option: WagonOption
  state?: OptionIconState
  onClick?: () => void
  className?: string
}

export function OptionIcon({
  option,
  state = 'default',
  onClick,
  className,
}: OptionIconProps) {
  const Icon = optionIcons[option]
  const label = wagonOptionLabels[option]

  const classes = [
    styles.optionIcon,
    styles[state],
    !onClick && styles.static,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type="button"
      className={classes}
      onClick={onClick}
      disabled={state === 'included'}
      aria-label={label}
      aria-pressed={state === 'selected'}
    >
      <Icon className={styles.icon} />
    </button>
  )
}
