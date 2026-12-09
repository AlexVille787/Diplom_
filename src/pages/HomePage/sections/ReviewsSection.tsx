import { useState } from 'react'
import person1 from '../../../assets/images/person_1.png'
import person2 from '../../../assets/images/person_2.png'
import styles from './ReviewsSection.module.css'

const reviews = [
  {
    avatar: person1,
    name: 'Екатерина Вальнова',
    text: 'Доброжелательные подсказки на всех этапах помогут правильно заполнить поля и без затруднений купить авиа или ж/д билет, даже если вы заказываете онлайн билет впервые.',
  },
  {
    avatar: person2,
    name: 'Евгений Стрыкало',
    text: 'СМС-сопровождение до посадки. Сразу после оплаты ж/д билетов и за 3 часа до отправления мы пришлем вам СМС-напоминание о поездке.',
  },
]

const dotsCount = 5

export function ReviewsSection() {
  const [activeDot, setActiveDot] = useState(0)

  return (
    <section className={styles.reviews} id="reviews">
      <div className="container">
        <h2 className={styles.title}>Отзывы</h2>
        <ul className={styles.list}>
          {reviews.map((review) => (
            <li key={review.name} className={styles.card}>
              <img
                className={styles.avatar}
                src={review.avatar}
                alt={review.name}
              />
              <div>
                <h3 className={styles.name}>{review.name}</h3>
                <blockquote className={styles.text}>{review.text}</blockquote>
              </div>
            </li>
          ))}
        </ul>
        <div className={styles.dots}>
          {Array.from({ length: dotsCount }, (_, index) => (
            <button
              key={index}
              type="button"
              className={`${styles.dot} ${index === activeDot ? styles.dotActive : ''}`}
              onClick={() => setActiveDot(index)}
              aria-label={`Слайд ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
