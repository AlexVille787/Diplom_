import type { RouteDirection, RouteItem } from '../../types/api'
import { formatDuration, formatTime } from '../../utils/format'
import {
  getClassMinPrice,
  wagonClassLabels,
  wagonClassOrder,
} from '../../utils/wagonClass'
import { Button } from '../Button/Button'
import TrainIcon from '../../assets/icons/Train.svg?react'
import ArrowIcon from '../../assets/icons/Arrow.svg?react'
import WiFiIcon from '../../assets/icons/WiFi.svg?react'
import ConditionerIcon from '../../assets/icons/Conditioner.svg?react'
import styles from './RouteCard.module.css'

interface RouteCardProps {
  route: RouteItem
  onSelect: () => void
  selectLabel?: string
}

function DirectionRow({
  direction,
  reverse,
}: {
  direction: RouteDirection
  reverse?: boolean
}) {
  return (
    <div className={styles.directionRow}>
      <div className={styles.point}>
        <span className={styles.time}>
          {formatTime(direction.from.datetime)}
        </span>
        <span className={styles.city}>{direction.from.city.name}</span>
        <span className={styles.station}>
          {direction.from.railway_station_name} вокзал
        </span>
      </div>
      <div className={styles.duration}>
        <span className={styles.durationText}>
          {formatDuration(direction.duration)}
        </span>
        <ArrowIcon
          className={`${styles.arrow} ${reverse ? styles.arrowReverse : ''}`}
        />
      </div>
      <div className={styles.point}>
        <span className={styles.time}>{formatTime(direction.to.datetime)}</span>
        <span className={styles.city}>{direction.to.city.name}</span>
        <span className={styles.station}>
          {direction.to.railway_station_name} вокзал
        </span>
      </div>
    </div>
  )
}

export function RouteCard({
  route,
  onSelect,
  selectLabel = 'Выбрать места',
}: RouteCardProps) {
  const { departure, arrival } = route

  return (
    <article className={styles.card}>
      <div className={styles.trainPanel}>
        <span className={styles.trainIconWrap}>
          <TrainIcon />
        </span>
        <span className={styles.trainName}>{departure.train.name}</span>
        <span className={styles.trainRoute}>
          {departure.from.city.name} → {departure.to.city.name}
        </span>
      </div>

      <div className={styles.directions}>
        <DirectionRow direction={departure} />
        {arrival && <DirectionRow direction={arrival} reverse />}
      </div>

      <div className={styles.pricePanel}>
        <ul className={styles.priceList}>
          {wagonClassOrder.map((wagonClass) => {
            const minPrice = getClassMinPrice(departure.price_info, wagonClass)
            if (minPrice === null) return null
            const seats = route.available_seats_info[wagonClass]
            return (
              <li key={wagonClass} className={styles.priceItem}>
                <span className={styles.classLabel}>
                  {wagonClassLabels[wagonClass]}
                </span>
                {seats !== undefined && (
                  <span className={styles.seatsCount}>{seats}</span>
                )}
                <span className={styles.price}>
                  от <b>{minPrice.toLocaleString('ru-RU')}</b> <span className={styles.currency}>₽</span>
                </span>
              </li>
            )
          })}
        </ul>
<div className={styles.buttonAmenities}>

        <div className={styles.amenities}>
          {departure.have_wifi && <WiFiIcon className={styles.amenityIcon} />}
          {departure.have_air_conditioning && (
            <ConditionerIcon className={styles.amenityIcon} />
          )}
        </div>
        <Button className={styles.selectButton} onClick={onSelect}>
          {selectLabel}
        </Button>
        </div>
      </div>
    </article>
  )
}
