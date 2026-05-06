import { isRouteErrorResponse, useRouteError } from 'react-router-dom'

export default function RouteError() {
  const error = useRouteError()

  if (isRouteErrorResponse(error)) {
    return (
      <section className="py-16 text-center">
        <h1 className="text-2xl font-semibold">{error.status} {error.statusText}</h1>
        <p className="mt-2 text-gray-600">{error.data || 'An error occurred while loading this page.'}</p>
      </section>
    )
  }

  return (
    <section className="py-16 text-center">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="mt-2 text-gray-600">Please try again or come back later.</p>
    </section>
  )
}


