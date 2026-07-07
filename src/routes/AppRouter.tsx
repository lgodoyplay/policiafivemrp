import { createBrowserRouter } from 'react-router-dom'

import { AdminLayout } from '@/layouts/AdminLayout'
import { AuthLayout } from '@/layouts/AuthLayout'
import { ForgotPasswordPage, LoginPage, ResetPasswordPage } from '@/pages/Auth'
import { AdminDashboardPage, AdminProfilePage, AdminSettingsPage } from '@/pages/Admin'
import { DepartmentDetailsPage, DepartmentsPage } from '@/pages/Departments'
import { AlbumDetailsPage, GalleryPage } from '@/pages/Gallery'
import {
  EffectiveCreatePage,
  EffectiveListPage,
  EffectiveMemberDetailsPage,
  StructureManagementPage,
} from '@/modules/effective/pages'
import { PublicLayout } from '@/layouts/PublicLayout'
import { InstitutionalPage } from '@/pages/Institutional'
import { NewsDetailsPage, NewsPage } from '@/pages/News'
import {
  ApplicationPage,
  CandidateDashboardPage,
  CandidateLoginPage,
  RecruitmentPage,
} from '@/pages/Recruitment'
import { HomePage } from '@/pages/Home'
import { NotFoundPage } from '@/pages/system/NotFoundPage'
import { FUTURE_ROUTES, PUBLIC_ROUTES } from '@/constants/routes'
import { CandidateProtectedRoute } from '@/routes/guards/CandidateProtectedRoute'
import { ProtectedRoute } from '@/routes/guards/ProtectedRoute'

export const appRouter = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: PUBLIC_ROUTES.home, element: <HomePage /> },
      { path: PUBLIC_ROUTES.institucional, element: <InstitutionalPage /> },
      { path: PUBLIC_ROUTES.departamentos, element: <DepartmentsPage /> },
      { path: PUBLIC_ROUTES.departamentoDetalhe, element: <DepartmentDetailsPage /> },
      { path: PUBLIC_ROUTES.recrutamento, element: <RecruitmentPage /> },
      { path: PUBLIC_ROUTES.recrutamentoInscricao, element: <ApplicationPage /> },
      { path: PUBLIC_ROUTES.candidatoLogin, element: <CandidateLoginPage /> },
      {
        element: <CandidateProtectedRoute />,
        children: [{ path: PUBLIC_ROUTES.candidatoPainel, element: <CandidateDashboardPage /> }],
      },
      { path: PUBLIC_ROUTES.noticias, element: <NewsPage /> },
      { path: PUBLIC_ROUTES.noticiaDetalhe, element: <NewsDetailsPage /> },
      { path: PUBLIC_ROUTES.galeria, element: <GalleryPage /> },
      { path: PUBLIC_ROUTES.galeriaAlbum, element: <AlbumDetailsPage /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: FUTURE_ROUTES.login, element: <LoginPage /> },
      { path: FUTURE_ROUTES.recuperarSenha, element: <ForgotPasswordPage /> },
      { path: FUTURE_ROUTES.novaSenha, element: <ResetPasswordPage /> },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          { path: FUTURE_ROUTES.admin, element: <AdminDashboardPage /> },
          { path: FUTURE_ROUTES.adminDashboard, element: <AdminDashboardPage /> },
          { path: FUTURE_ROUTES.adminEffective, element: <EffectiveListPage /> },
          { path: FUTURE_ROUTES.adminEffectiveCreate, element: <EffectiveCreatePage /> },
          { path: FUTURE_ROUTES.adminEffectiveDetails, element: <EffectiveMemberDetailsPage /> },
          { path: FUTURE_ROUTES.adminStructure, element: <StructureManagementPage /> },
          { path: FUTURE_ROUTES.adminProfile, element: <AdminProfilePage /> },
          { path: FUTURE_ROUTES.adminSettings, element: <AdminSettingsPage /> },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])
