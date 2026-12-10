import styles from './Loader.module.css'

interface LoaderProps {
  text?: string
}

export function Loader({ text = 'Идёт поиск' }: LoaderProps) {
  return (
    <div className={styles.loader}>
      <p className={styles.text}>{text}</p>
      <div className={styles.track}>
        <div className={styles.stripes} />
        <div className={styles.train} />
      </div>
    </div>
  )
}
