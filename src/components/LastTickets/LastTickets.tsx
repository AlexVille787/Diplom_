import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchLastRoutes } from '../../services/api'
import type { LastRoute } from '../../types/api'
import { formatPrice } from '../../utils/format'
import WiFiIcon from '../../assets/icons/WiFi.svg?react'
import RocketIcon from '../../assets/icons/Rocket.svg?react'
import ConditionerIcon from '../../assets/icons/Conditioner.svg?react'
import styles from './LastTickets.module.css'

export function LastTickets() {
  const navigate = useNavigate()
  const [tickets, setTickets] = useState<LastRoute[]>([])

  useEffect(() => {
    let cancelled = false
    fetchLastRoutes()
      .then((result) => {
        if (!cancelled) setTickets(result.slice(0, 3))
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  function handleClick(ticket: LastRoute) {
    const { from, to } = ticket.departure
    const params = new URLSearchParams({
      from_city_id: from.city._id,
      to_city_id: to.city._id,
      from_city_name: from.city.name,
      to_city_name: to.city.name,
    })
    navigate(`/search?${params.toString()}`)
  }

  if (tickets.length === 0) return null

  return (
    <section className={styles.lastTickets}>
      <h3 className={styles.title}>Последние билеты</h3>
      <ul className={styles.list}>
        {tickets.map((ticket) => {
          const { from, to } = ticket.departure
          return (
            <li key={ticket.departure._id}>
              <button
                type="button"
                className={styles.card}
                onClick={() => handleClick(ticket)}
              >
                <span className={styles.cities}>
                  <span className={styles.city}>{from.city.name}</span>
                  <span className={styles.station}>
                    {from.railway_station_name} вокзал
                  </span>
                </span>
                <span className={`${styles.cities} ${styles.citiesRight}`}>
                  <span className={styles.city}>{to.city.name}</span>
                  <span className={styles.station}>
                    {to.railway_station_name} вокзал
                  </span>
                </span>
                <span className={styles.cardFooter}>
                  <span className={styles.amenities}>
                    {ticket.departure.have_wifi && (
                      <WiFiIcon className={styles.amenityIcon} />
                    )}
                    {ticket.is_express && <RocketIcon className={styles.amenityIcon} />}
                    {ticket.departure.have_air_conditioning && (
                      <ConditionerIcon className={styles.amenityIcon} />
                    )}
                  </span>
                  <span className={styles.price}>
                    от <b>{formatPrice(ticket.min_price)}</b>
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
