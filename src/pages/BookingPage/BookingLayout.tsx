import { Outlet, useLocation } from 'react-router-dom'
import { SearchBanner } from '../../components/SearchBanner/SearchBanner'
import { Stepper } from '../../components/Stepper/Stepper'

function getStep(pathname: string): number {
  if (pathname.includes('passengers')) return 2
  if (pathname.includes('payment')) return 3
  if (pathname.includes('review')) return 4
  return 1
}

export function BookingLayout() {
  const location = useLocation()

  return (
    <>
      <SearchBanner />
      <Stepper currentStep={getStep(location.pathname)} />
      <Outlet />
    </>
  )
}
