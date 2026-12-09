import styles from './Header.module.css'

const navItems = [
  { href: '#about', label: 'О нас' },
  { href: '#how-it-works', label: 'Как это работает' },
  { href: '#reviews', label: 'Отзывы' },
  { href: '#contacts', label: 'Контакты' },
]

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logoRow}>
        <div className={`container ${styles.rowInner}`}>
          <span className={styles.logo}>Лого</span>
        </div>
      </div>
      <nav className={styles.navRow}>
        <div className={`container ${styles.rowInner}`}>
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li key={item.href}>
                <a className={styles.navLink} href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}
