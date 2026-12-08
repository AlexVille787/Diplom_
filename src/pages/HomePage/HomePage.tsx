import { useDocumentTitle } from '../../hooks/useDocumentTitle'

export function HomePage() {
  useDocumentTitle('Главная')

  return (
    <section>
      <h1>Главная страница</h1>
      <p>Проект инициализирован: React + TypeScript + Vite + React Router.</p>
    </section>
  )
}
