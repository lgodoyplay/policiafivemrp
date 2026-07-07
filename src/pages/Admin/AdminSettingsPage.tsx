import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'

import { WidgetCard } from '@/components/admin'
import { ErrorState } from '@/components/common/ErrorState'
import { Alert } from '@/components/ui/Alert'
import { Badge } from '@/components/ui/Badge'
import { Skeleton } from '@/components/ui/Skeleton'
import { dashboardService } from '@/services/admin/dashboardService'
import { applyAdminSeo } from '@/utils/adminSeo'

export function AdminSettingsPage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['admin', 'settings'],
    queryFn: dashboardService.getDashboardSettings,
  })

  useEffect(() => {
    applyAdminSeo('Configuracoes | Sistema Inteligente Policial')
  }, [])

  if (isLoading) return <Skeleton className="h-72 w-full" />
  if (isError || !data) {
    return <ErrorState message="Nao foi possivel carregar as configuracoes do painel." onRetry={refetch} />
  }

  return (
    <div className="grid gap-4">
      <Alert
        message="A organizacao de widgets, exibicao de cards e atalhos favoritos esta preparada para persistencia futura por usuario."
        title="Dashboard pronto para personalizacao"
        variant="info"
      />

      <WidgetCard description="Estrutura inicial para configuracao do painel." title="Widgets configurados">
        <div className="grid gap-3">
          {data.widgets.map((widget) => (
            <div key={widget.id} className="flex items-center justify-between rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-2)] p-3 text-sm">
              <div>
                <p className="font-medium text-[var(--text-strong)]">{widget.titulo}</p>
                <p className="text-[var(--muted)]">Tamanho: {widget.tamanho}</p>
              </div>
              <Badge>{widget.ativo ? 'Ativo' : 'Oculto'}</Badge>
            </div>
          ))}
        </div>
      </WidgetCard>
    </div>
  )
}
