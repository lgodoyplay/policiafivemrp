import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'

import { ChartCard, DataTable, NotificationPanel, StatisticCard, WidgetCard } from '@/components/admin'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Badge } from '@/components/ui/Badge'
import { Skeleton } from '@/components/ui/Skeleton'
import { dashboardService } from '@/services/admin/dashboardService'
import { applyAdminSeo } from '@/utils/adminSeo'

function DashboardSkeleton() {
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 lg:grid-cols-3">
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-40 w-full" />
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <Skeleton className="h-80 w-full" />
        <Skeleton className="h-80 w-full" />
      </div>
    </div>
  )
}

const activityVariant = {
  documento: 'default',
  candidato: 'success',
  investigacao: 'danger',
  curso: 'warning',
} as const

export function AdminDashboardPage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['admin', 'dashboard'],
    queryFn: dashboardService.getDashboardConfig,
  })

  useEffect(() => {
    applyAdminSeo('Dashboard Administrativo | Sistema Inteligente Policial')
  }, [])

  if (isLoading) return <DashboardSkeleton />
  if (isError || !data) {
    return <ErrorState message="Nao foi possivel carregar o dashboard administrativo." onRetry={refetch} />
  }

  const visibleStats = data.statistics.filter((item) => data.settings.visibleStatisticIds.includes(item.id))

  return (
    <div className="grid gap-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {visibleStats.map((statistic) => (
          <StatisticCard key={statistic.id} statistic={statistic} />
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        {data.charts.map((series) => (
          <ChartCard key={series.id} series={series} />
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <DataTable
          columns={[
            { key: 'titulo', header: 'Atividade' },
            { key: 'descricao', header: 'Descricao' },
            {
              key: 'tipo',
              header: 'Tipo',
              render: (row) => <Badge variant={activityVariant[row.tipo]}>{row.tipo}</Badge>,
            },
            { key: 'usuario', header: 'Usuario' },
            { key: 'horario', header: 'Horario' },
          ]}
          description="Mock inicial preparado para sincronizacao futura com eventos do sistema."
          emptyMessage="Nenhuma atividade recente encontrada."
          rows={data.activities}
          title="RecentActivities"
        />

        <NotificationPanel items={data.notifications} />
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <WidgetCard description="Atalhos personalizados que futuramente serao persistidos por usuario." title="Meus atalhos">
          {data.favorites.length === 0 ? (
            <EmptyState description="Nenhum atalho favoritado ate o momento." title="Sem favoritos" />
          ) : (
            <div className="grid gap-3 sm:grid-cols-3">
              {data.favorites.map((item) => (
                <div key={item.id} className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-2)] p-3 text-sm">
                  <p className="font-semibold text-[var(--text-strong)]">{item.nome}</p>
                  <p className="mt-1 text-[var(--muted)]">{item.rota}</p>
                </div>
              ))}
            </div>
          )}
        </WidgetCard>

        <WidgetCard description="Preparado para reorganizacao futura de widgets e visibilidade de cards." title="DashboardSettings">
          <div className="grid gap-3 text-sm text-[var(--muted)]">
            {data.settings.widgets.map((widget) => (
              <div key={widget.id} className="flex items-center justify-between rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-2)] p-3">
                <span className="text-[var(--text-strong)]">{widget.titulo}</span>
                <Badge>{widget.ativo ? 'Ativo' : 'Oculto'}</Badge>
              </div>
            ))}
          </div>
        </WidgetCard>
      </section>
    </div>
  )
}
