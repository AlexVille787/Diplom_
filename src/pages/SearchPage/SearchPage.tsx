import { useSearchParams } from 'react-router-dom'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import styles from './SearchPage.module.css'

export function SearchPage() {
  useDocumentTitle('Поиск билетов')
  const [searchParams] = useSearchParams()

  return (
    <div className={`container ${styles.searchPage}`}>
      <h1 className={styles.title}>Поиск билетов</h1>
      <p className={styles.note}>Страница результатов поиска (в разработке).</p>
      <ul className={styles.params}>
        {Array.from(searchParams.entries()).map(([key, value]) => (
          <li key={key}>
            <b>{key}</b>: {value}
          </li>
        ))}
      </ul>
    </div>
  )
}
