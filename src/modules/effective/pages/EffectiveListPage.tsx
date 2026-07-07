import { useEffect } from 'react'
import { Link } from 'react-router-dom'

import { AdminPageHeader, AdminSection, StatisticCard } from '@/components/admin'
import { MemberCard, MemberTable } from '@/components/effective'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/Skeleton'
import { FUTURE_ROUTES } from '@/constants/routes'
import { useDepartments, useEffectiveMembers, useEffectiveMetrics, useRanks, useUnits } from '@/modules/effective/hooks/useEffectiveData'
import { applyAdminSeo } from '@/utils/adminSeo'

function EffectiveListSkeleton() {
  return (
    <div className="grid gap-4">
      <Skeleton className="h-16 w-full" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <Skeleton className="h-36 w-full" />
        <Skeleton className="h-36 w-full" />
        <Skeleton className="h-36 w-full" />
      </div>
      <Skeleton className="h-96 w-full" />
    </div>
  )
}

export function EffectiveListPage() {
  const { data: members, isLoading: membersLoading, isError: membersError, refetch: refetchMembers } = useEffectiveMembers()
  const { data: metrics, isLoading: metricsLoading } = useEffectiveMetrics()
  const { data: ranks = [] } = useRanks()
  const { data: departments = [] } = useDepartments()
  const { data: units = [] } = useUnits()

  useEffect(() => {
    applyAdminSeo('Gestao de Efetivo | Sistema Inteligente Policial')
  }, [])

  if (membersLoading || metricsLoading) return <EffectiveListSkeleton />
  if (membersError || !members || !metrics) {
    return <ErrorState message="Nao foi possivel carregar o modulo de efetivo." onRetry={refetchMembers} />
  }

  return (
    <div className="grid gap-6">
      <AdminPageHeader
        acoes={
          <Link to={FUTURE_ROUTES.adminEffectiveCreate}>
            <Button>Cadastrar integrante</Button>
          </Link>
        }
        descricao="Gerencie integrantes, cargos, departamentos, unidades e historico funcional."
        titulo="Gestao de efetivo"
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <StatisticCard statistic={{ id: 'total', titulo: 'Total integrantes', valor: String(metrics.totalIntegrantes), variacao: 'Dinamico', descricao: 'Quantidade total registrada.', icone: 'user' }} />
        <StatisticCard statistic={{ id: 'ativos', titulo: 'Ativos', valor: String(metrics.ativos), variacao: 'Atual', descricao: 'Integrantes em atividade.', icone: 'security' }} />
        <StatisticCard statistic={{ id: 'afastados', titulo: 'Afastados', valor: String(metrics.afastados), variacao: 'Atual', descricao: 'Integrantes temporariamente afastados.', icone: 'document' }} />
        <StatisticCard statistic={{ id: 'novos', titulo: 'Novos membros', valor: String(metrics.novosMembros), variacao: 'Ano atual', descricao: 'Entradas recentes no efetivo.', icone: 'course' }} />
        <StatisticCard statistic={{ id: 'promocoes', titulo: 'Promocoes recentes', valor: String(metrics.promocoesRecentes), variacao: 'Historico', descricao: 'Promocoes registradas recentemente.', icone: 'settings' }} />
      </section>

      <AdminSection descricao="Tabela completa preparada para filtros e acoes administrativas." titulo="Lista geral de integrantes">
        <MemberTable departments={departments} members={members} ranks={ranks} units={units} />
      </AdminSection>

      <AdminSection descricao="Visualizacao adaptada para mobile e consultas rapidas." titulo="Cards de integrantes">
        {members.length === 0 ? (
          <EmptyState description="Cadastre integrantes para visualizar o efetivo." title="Sem integrantes cadastrados" />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {members.map((member) => (
              <MemberCard
                key={member.id}
                department={departments.find((item) => item.id === member.departmentId)}
                member={member}
                rank={ranks.find((item) => item.id === member.rankId)}
              />
            ))}
          </div>
        )}
      </AdminSection>
    </div>
  )
}
