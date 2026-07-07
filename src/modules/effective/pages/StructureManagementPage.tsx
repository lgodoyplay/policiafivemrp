import { useEffect } from 'react'

import { AdminDataTable, AdminPageHeader, AdminSection } from '@/components/admin'
import { ErrorState } from '@/components/common/ErrorState'
import { useEffectiveStructure } from '@/modules/effective/hooks/useEffectiveData'
import { applyAdminSeo } from '@/utils/adminSeo'

export function StructureManagementPage() {
  const { data, isLoading, isError, refetch } = useEffectiveStructure()

  useEffect(() => {
    applyAdminSeo('Estrutura organizacional | Sistema Inteligente Policial')
  }, [])

  if (isLoading) return null
  if (isError || !data) {
    return <ErrorState message="Nao foi possivel carregar a estrutura organizacional." onRetry={refetch} />
  }

  return (
    <div className="grid gap-6">
      <AdminPageHeader
        descricao="Gerencie cargos, departamentos, divisoes e unidades sem hierarquia fixa no frontend."
        titulo="Estrutura organizacional"
      />

      <div className="grid gap-4 xl:grid-cols-2">
        <AdminSection descricao="Cargos dinamicos com nivel, ordem e permissoes vinculadas." titulo="RankManagement">
          <AdminDataTable
            columns={[
              { key: 'nome', header: 'Nome', sortable: true },
              { key: 'descricao', header: 'Descricao' },
              { key: 'nivel', header: 'Nivel', sortable: true },
              { key: 'ordem', header: 'Ordem', sortable: true },
            ]}
            getRowId={(row) => row.id}
            rows={data.ranks}
          />
        </AdminSection>

        <AdminSection descricao="Departamentos configuraveis pela instituicao." titulo="Departamentos">
          <AdminDataTable
            columns={[
              { key: 'nome', header: 'Nome', sortable: true },
              { key: 'descricao', header: 'Descricao' },
            ]}
            getRowId={(row) => row.id}
            rows={data.departments}
          />
        </AdminSection>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <AdminSection descricao="Divisoes vinculadas a departamentos dinamicos." titulo="Divisoes">
          <AdminDataTable
            columns={[
              { key: 'nome', header: 'Nome', sortable: true },
              { key: 'departmentId', header: 'Departamento' },
              { key: 'descricao', header: 'Descricao' },
            ]}
            getRowId={(row) => row.id}
            rows={data.divisions}
          />
        </AdminSection>

        <AdminSection descricao="Unidades vinculadas a divisoes configuraveis." titulo="Unidades">
          <AdminDataTable
            columns={[
              { key: 'nome', header: 'Nome', sortable: true },
              { key: 'divisionId', header: 'Divisao' },
              { key: 'descricao', header: 'Descricao' },
            ]}
            getRowId={(row) => row.id}
            rows={data.units}
          />
        </AdminSection>
      </div>
    </div>
  )
}
