import type { PropsWithChildren } from 'react'
import { Navigate } from 'react-router-dom'

import { FUTURE_ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'

export function SessionGuard({ children }: PropsWithChildren) {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="grid min-h-screen place-items-center bg-[var(--background)]">
        <p className="text-sm text-[var(--muted)]">Verificando sessao...</p>
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate replace to={FUTURE_ROUTES.admin} />
  }

  return <>{children}</>
}
