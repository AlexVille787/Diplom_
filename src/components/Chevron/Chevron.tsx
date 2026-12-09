import styles from './Chevron.module.css'

type ChevronDirection = 'left' | 'right' | 'up' | 'down'

interface ChevronProps {
  direction?: ChevronDirection
  className?: string
}

export function Chevron({ direction = 'left', className }: ChevronProps) {
  const classes = [styles.chevron, styles[direction], className]
    .filter(Boolean)
    .join(' ')

  return (
    <svg
      className={classes}
      width="10"
      height="16"
      viewBox="0 0 10 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8.5 1.5L2 8L8.5 14.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
