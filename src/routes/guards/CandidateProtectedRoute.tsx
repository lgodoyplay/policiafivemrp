import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { PUBLIC_ROUTES } from '@/constants/routes'
import { recruitmentService } from '@/services/cms/recruitmentService'

export function CandidateProtectedRoute() {
  const location = useLocation()
  const isAllowed = recruitmentService.isCandidateAuthenticated()

  if (!isAllowed) {
    return <Navigate replace state={{ from: location.pathname }} to={PUBLIC_ROUTES.candidatoLogin} />
  }

  return <Outlet />
}
