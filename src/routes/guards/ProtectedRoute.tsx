import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { FUTURE_ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'

export function ProtectedRoute() {
  const location = useLocation()
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="grid min-h-screen place-items-center bg-[var(--background)]">
        <p className="text-sm text-[var(--muted)]">Verificando autenticacao...</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate replace state={{ from: location.pathname }} to={FUTURE_ROUTES.login} />
  }

  return <Outlet />
}
