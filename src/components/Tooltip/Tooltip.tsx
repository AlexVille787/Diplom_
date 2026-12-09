import type { ReactNode } from 'react'
import styles from './Tooltip.module.css'

interface TooltipProps {
  content: string
  children: ReactNode
  className?: string
}

export function Tooltip({ content, children, className }: TooltipProps) {
  return (
    <span className={[styles.tooltip, className].filter(Boolean).join(' ')}>
      {children}
      <span className={styles.bubble} role="tooltip">
        {content}
      </span>
    </span>
  )
}
