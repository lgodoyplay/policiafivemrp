import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'

import { AdminHeader, Breadcrumb, Sidebar, UserMenu } from '@/components/admin'
import { ErrorState } from '@/components/common/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { dashboardService } from '@/services/admin/dashboardService'
import { userService } from '@/services/admin/userService'
import { applyAdminSeo } from '@/utils/adminSeo'

export function AdminLayout() {
  const [search, setSearch] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const {
    data: dashboard,
    isLoading: dashboardLoading,
    isError: dashboardError,
    refetch: refetchDashboard,
  } = useQuery({
    queryKey: ['admin', 'layout', 'dashboard-config'],
    queryFn: dashboardService.getDashboardConfig,
  })
  const {
    data: profile,
    isLoading: profileLoading,
    isError: profileError,
    refetch: refetchProfile,
  } = useQuery({
    queryKey: ['admin', 'layout', 'profile'],
    queryFn: userService.getCurrentProfile,
  })

  useEffect(() => {
    applyAdminSeo('Admin | Sistema Inteligente Policial')
  }, [])

  if (dashboardLoading || profileLoading) {
    return (
      <div className="grid min-h-screen gap-4 bg-[var(--background)] p-6 lg:grid-cols-[280px_1fr]">
        <Skeleton className="h-[80vh] w-full" />
        <div className="grid gap-4">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-[70vh] w-full" />
        </div>
      </div>
    )
  }

  if (dashboardError || profileError || !dashboard || !profile) {
    return (
      <div className="min-h-screen bg-[var(--background)] p-6">
        <ErrorState
          message="Nao foi possivel carregar a estrutura administrativa."
          onRetry={() => {
            void refetchDashboard()
            void refetchProfile()
          }}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--text)] md:grid md:grid-cols-[280px_1fr]">
      <Sidebar isOpen={sidebarOpen} items={dashboard.menuItems} onClose={() => setSidebarOpen(false)} />

      <div className="grid min-h-screen gap-4 p-4 md:p-6 xl:grid-cols-[1fr_300px]">
        <div className="grid content-start gap-4">
          <AdminHeader
            institutionName={dashboard.institutionName}
            profile={profile}
            search={search}
            onOpenSidebar={() => setSidebarOpen(true)}
            onSearchChange={setSearch}
          />
          <Breadcrumb />
          <main>
            <Outlet />
          </main>
          <footer className="text-xs text-[var(--muted)]">Area administrativa preparada para configuracao dinamica e Supabase.</footer>
        </div>

        <aside className="hidden content-start gap-4 xl:grid">
          <UserMenu profile={profile} />
        </aside>
      </div>
    </div>
  )
}
