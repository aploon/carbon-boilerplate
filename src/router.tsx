import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import RootLayout from './components/layout/RootLayout'
import RouteError from './pages/errors/route-error'
import NotAllowed from './pages/errors/not-allowed'
import NotFound from './pages/errors/not-found'

const Home = lazy(() => import('./pages/home/index'))

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <Suspense fallback={null}><Home /></Suspense> },
      { path: 'not-allowed', element: <Suspense fallback={null}><NotAllowed /></Suspense> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default function AppRouter() {
  return <RouterProvider router={router} />
}
