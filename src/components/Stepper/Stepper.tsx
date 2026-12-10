import styles from './Stepper.module.css'

const steps = ['Билеты', 'Пассажиры', 'Оплата', 'Проверка']

interface StepperProps {
  currentStep: number
}

export function Stepper({ currentStep }: StepperProps) {
  return (
    <div className={styles.stepper}>
      <ol className={`container ${styles.list}`}>
        {steps.map((step, index) => {
          const number = index + 1
          return (
            <li
              key={step}
              className={`${styles.step} ${number <= currentStep ? styles.active : ''}`}
            >
              <span className={styles.number}>{number}</span>
              <span className={styles.label}>{step}</span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
