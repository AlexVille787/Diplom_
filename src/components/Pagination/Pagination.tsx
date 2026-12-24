import { getPaginationRange } from '../../utils/getPaginationRange'
import { Chevron } from '../Chevron/Chevron'
import styles from './Pagination.module.css'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  className?: string
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  const items = getPaginationRange(currentPage, totalPages)

  const pageClasses = (page: number) =>
    [styles.page, page === currentPage && styles.active]
      .filter(Boolean)
      .join(' ')

  return (
    <nav
      className={[styles.pagination, className].filter(Boolean).join(' ')}
      aria-label="Пагинация"
    >
      <button
        type="button"
        className={styles.page}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        aria-label="Предыдущая страница"
      >
        <Chevron direction="left"
        className={styles.chevronIcon} />
      </button>

      {items.map((item, index) =>
        item === 'ellipsis' ? (
          <span key={`ellipsis-${index}`} className={styles.ellipsis}>
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            className={pageClasses(item)}
            onClick={() => onPageChange(item)}
            aria-current={item === currentPage ? 'page' : undefined}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        className={styles.page}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        aria-label="Следующая страница"
      >
        <Chevron direction="right" 
        className={`${styles.chevronIcon} ${styles.chevronIcon_rotate}`}/>
      </button>
    </nav>
  )
}
