import { SearchForm } from '../../../components/SearchForm/SearchForm'
import styles from './HeroSection.module.css'

export function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <h1 className={styles.title}>
          <span className={styles.thin}>Вся жизнь -</span>
          <span className={styles.bold}>путешествие!</span>
        </h1>
        <SearchForm />
      </div>
    </section>
  )
}
