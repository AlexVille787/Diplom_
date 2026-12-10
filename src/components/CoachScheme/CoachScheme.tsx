import type { CoachSeat } from '../../types/api'
import styles from './CoachScheme.module.css'

interface CoachSchemeProps {
  seats: CoachSeat[]
  selected: number[]
}

export function CoachScheme({ seats, selected }: CoachSchemeProps) {
  return (
    <div className={styles.scheme}>
      <div className={styles.wagon}>
        {seats.map((seat) => {
          const classes = [
            styles.seat,
            !seat.available && styles.occupied,
            selected.includes(seat.index) && styles.selected,
          ]
            .filter(Boolean)
            .join(' ')
          return (
            <span
              key={seat.index}
              className={classes}
              title={`Место ${seat.index}`}
            >
              {seat.index}
            </span>
          )
        })}
      </div>
    </div>
  )
}
