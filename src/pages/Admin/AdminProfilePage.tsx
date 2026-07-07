import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'

import { WidgetCard } from '@/components/admin'
import { ErrorState } from '@/components/common/ErrorState'
import { Avatar } from '@/components/ui/Avatar'
import { Skeleton } from '@/components/ui/Skeleton'
import { userService } from '@/services/admin/userService'
import { applyAdminSeo } from '@/utils/adminSeo'

export function AdminProfilePage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['admin', 'profile'],
    queryFn: userService.getCurrentProfile,
  })

  useEffect(() => {
    applyAdminSeo('Meu Perfil | Sistema Inteligente Policial')
  }, [])

  if (isLoading) return <Skeleton className="h-72 w-full" />
  if (isError || !data) {
    return <ErrorState message="Nao foi possivel carregar o perfil administrativo." onRetry={refetch} />
  }

  return (
    <WidgetCard description="Dados preparados para sincronizacao futura com Supabase Auth e perfis internos." title="Meu perfil">
      <div className="grid gap-4 md:grid-cols-[auto_1fr] md:items-start">
        <Avatar alt={data.nome} fallback={data.nome} size="lg" src={data.foto} status="online" />
        <dl className="grid gap-3 text-sm">
          <div>
            <dt className="text-[var(--muted)]">Nome</dt>
            <dd className="font-medium text-[var(--text-strong)]">{data.nome}</dd>
          </div>
          <div>
            <dt className="text-[var(--muted)]">Email</dt>
            <dd className="font-medium text-[var(--text-strong)]">{data.email}</dd>
          </div>
          <div>
            <dt className="text-[var(--muted)]">Cargo</dt>
            <dd className="font-medium text-[var(--text-strong)]">{data.cargo}</dd>
          </div>
          <div>
            <dt className="text-[var(--muted)]">Departamento</dt>
            <dd className="font-medium text-[var(--text-strong)]">{data.departamento}</dd>
          </div>
        </dl>
      </div>
    </WidgetCard>
  )
}
