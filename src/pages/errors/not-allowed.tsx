import { useNavigate } from 'react-router-dom'
import { Button } from '@carbon/react'
import Container from '@/components/ui/Container'

export default function NotAllowed() {
  const navigate = useNavigate()

  return (
    <Container>
      <section className="py-16 text-center max-w-2xl mx-auto">
        <div className="mb-8">
          <div className="w-20 h-20 rounded-full bg-yellow-100 flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h1 className="text-3xl font-semibold text-gray-900 mb-3">Access Not Allowed</h1>
          <p className="text-lg text-gray-600">
            You don't have permission to access this page.
          </p>
          <p className="mt-2 text-gray-500">
            If you believe this is an error, please contact support or check your account permissions.
          </p>
        </div>
        
        <div className="flex gap-3 justify-center">
          <Button
            kind="primary"
            onClick={() => navigate(-1)}
          >
            Go Back
          </Button>
          <Button
            kind="secondary"
            onClick={() => navigate('/')}
          >
            Return to Home
          </Button>
        </div>
      </section>
    </Container>
  )
}

  