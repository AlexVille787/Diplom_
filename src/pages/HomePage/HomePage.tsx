import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { HeroSection } from './sections/HeroSection'
import { AboutSection } from './sections/AboutSection'
import { HowItWorksSection } from './sections/HowItWorksSection'
import { ReviewsSection } from './sections/ReviewsSection'

export function HomePage() {
  useDocumentTitle('Главная')

  return (
    <>
      <HeroSection />
      <AboutSection />
      <HowItWorksSection />
      <ReviewsSection />
    </>
  )
}
