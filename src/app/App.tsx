import { RouterProvider } from 'react-router-dom'

import { ErrorBoundary } from '@/components/errors/ErrorBoundary'
import { AppProviders } from '@/providers/AppProviders'
import { appRouter } from '@/routes/AppRouter'

export function App() {
  return (
    <ErrorBoundary>
      <AppProviders>
        <RouterProvider router={appRouter} />
      </AppProviders>
    </ErrorBoundary>
  )
}
