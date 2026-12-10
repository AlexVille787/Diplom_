import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '../components/Layout/Layout'
import { HomePage } from '../pages/HomePage/HomePage'
import { SearchPage } from '../pages/SearchPage/SearchPage'
import { BookingLayout } from '../pages/BookingPage/BookingLayout'
import { SeatsPage } from '../pages/BookingPage/SeatsPage'
import { PassengersPage } from '../pages/BookingPage/PassengersPage'
import { PaymentPage } from '../pages/BookingPage/PaymentPage'
import { ReviewPage } from '../pages/BookingPage/ReviewPage'
import { SuccessPage } from '../pages/SuccessPage/SuccessPage'
import { NotFoundPage } from '../pages/NotFoundPage/NotFoundPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'search', element: <SearchPage /> },
      {
        path: 'booking',
        element: <BookingLayout />,
        children: [
          { path: 'seats', element: <SeatsPage /> },
          { path: 'passengers', element: <PassengersPage /> },
          { path: 'payment', element: <PaymentPage /> },
          { path: 'review', element: <ReviewPage /> },
        ],
      },
      { path: 'success', element: <SuccessPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
