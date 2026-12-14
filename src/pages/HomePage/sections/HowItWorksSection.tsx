import ComputerIcon from '../../../assets/icons/Computer.svg?react'
import OfficeIcon from '../../../assets/icons/Office.svg?react'
import GlobeIcon from '../../../assets/icons/Globe.svg?react'
import { Button } from '../../../components/Button/Button'
import styles from './HowItWorksSection.module.css'

const steps = [
  { Icon: ComputerIcon, text: 'Удобный заказ на сайте' },
  { Icon: OfficeIcon, text: 'Нет необходимости ехать в офис' },
  { Icon: GlobeIcon, text: 'Огромный выбор направлений' },
]

export function HowItWorksSection() {
  return (
    <section className={styles.howItWorks} id="how-it-works">
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Как это работает</h2>
          <Button className={styles.knowMore}variant="outline-dark">Узнать больше</Button>
        </div>
        <ul className={styles.steps}>
          {steps.map(({ Icon, text }) => (
            <li key={text} className={styles.step}>
              <span className={styles.iconCircle}>
                <Icon />
              </span>
              <p className={styles.stepText}>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
