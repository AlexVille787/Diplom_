import { Outlet } from 'react-router-dom'
import { Header } from '../Header/Header'
import { Footer } from '../Footer/Footer'
import { BookingProvider } from '../../context/BookingContext'
import styles from './Layout.module.css'

export function Layout() {
  return (
    <BookingProvider>
      <div className={styles.layout}>
        <Header />
        <main className={styles.main}>
          <Outlet />
        </main>
        <Footer />
      </div>
    </BookingProvider>
  )
}
