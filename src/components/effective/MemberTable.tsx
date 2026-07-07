import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { DataTable } from '@/components/admin/tables/DataTable'
import { FilterBuilder } from '@/components/admin'
import { DepartmentBadge } from '@/components/effective/DepartmentBadge'
import { RankBadge } from '@/components/effective/RankBadge'
import { Avatar } from '@/components/ui/Avatar'
import { FUTURE_ROUTES } from '@/constants/routes'
import type { FilterOption } from '@/types/admin'
import type { Department, Member, Rank, Unit } from '@/types/effective'

type MemberTableProps = {
  members: Member[]
  ranks: Rank[]
  departments: Department[]
  units: Unit[]
}

const filters: FilterOption[] = [
  { id: 'nome', tipo: 'text', label: 'Nome', placeholder: 'Filtrar por nome' },
  { id: 'matricula', tipo: 'text', label: 'Matricula', placeholder: 'Filtrar por matricula' },
  { id: 'cargo', tipo: 'select', label: 'Cargo' },
  { id: 'departamento', tipo: 'select', label: 'Departamento' },
  { id: 'unidade', tipo: 'select', label: 'Unidade' },
  { id: 'status', tipo: 'select', label: 'Status', options: [
    { label: 'Todos', value: '' },
    { label: 'Ativo', value: 'ativo' },
    { label: 'Afastado', value: 'afastado' },
    { label: 'Treinamento', value: 'treinamento' },
    { label: 'Inativo', value: 'inativo' },
  ] },
]

type FilterValues = Record<string, string>

type MemberRow = Member

export function MemberTable({ members, ranks, departments, units }: MemberTableProps) {
  const navigate = useNavigate()
  const [filterValues, setFilterValues] = useState<FilterValues>({
    nome: '',
    matricula: '',
    cargo: '',
    departamento: '',
    unidade: '',
    status: '',
  })

  const filteredMembers = useMemo(
    () =>
      members.filter((member) => {
        const matchesName = !filterValues.nome || member.nomeCompleto.toLowerCase().includes(filterValues.nome.toLowerCase())
        const matchesEnrollment = !filterValues.matricula || member.matricula.toLowerCase().includes(filterValues.matricula.toLowerCase())
        const matchesRank = !filterValues.cargo || member.rankId === filterValues.cargo
        const matchesDepartment = !filterValues.departamento || member.departmentId === filterValues.departamento
        const matchesUnit = !filterValues.unidade || member.unitId === filterValues.unidade
        const matchesStatus = !filterValues.status || member.status === filterValues.status

        return matchesName && matchesEnrollment && matchesRank && matchesDepartment && matchesUnit && matchesStatus
      }),
    [filterValues, members],
  )

  const dynamicFilters = filters.map((filter) => {
    if (filter.id === 'cargo') {
      return { ...filter, options: [{ label: 'Todos', value: '' }, ...ranks.map((item) => ({ label: item.nome, value: item.id }))] }
    }
    if (filter.id === 'departamento') {
      return { ...filter, options: [{ label: 'Todos', value: '' }, ...departments.map((item) => ({ label: item.nome, value: item.id }))] }
    }
    if (filter.id === 'unidade') {
      return { ...filter, options: [{ label: 'Todos', value: '' }, ...units.map((item) => ({ label: item.nome, value: item.id }))] }
    }
    return filter
  })

  return (
    <DataTable<MemberRow>
      actions={(row) => ({
        onView: () => navigate(`${FUTURE_ROUTES.adminEffective}/${row.id}`),
        onEdit: () => navigate(`${FUTURE_ROUTES.adminEffective}/${row.id}`),
        onDelete: () => undefined,
        onDuplicate: () => undefined,
      })}
      columns={[
        {
          key: 'foto',
          header: 'Foto',
          render: (row) => <Avatar alt={row.nomeCompleto} fallback={row.nomeCompleto} size="sm" src={row.foto} status={row.status === 'ativo' ? 'online' : 'offline'} />,
        },
        { key: 'nomeCompleto', header: 'Nome', sortable: true },
        { key: 'matricula', header: 'Matricula', sortable: true },
        {
          key: 'rankId',
          header: 'Cargo',
          render: (row) => <RankBadge rank={ranks.find((item) => item.id === row.rankId)} />,
        },
        {
          key: 'departmentId',
          header: 'Departamento',
          render: (row) => <DepartmentBadge department={departments.find((item) => item.id === row.departmentId)} />,
        },
        { key: 'status', header: 'Status', sortable: true },
        { key: 'dataEntrada', header: 'Data entrada', sortable: true },
      ]}
      emptyMessage="Nenhum integrante encontrado."
      filters={<FilterBuilder filters={dynamicFilters} values={filterValues} onChange={(id, value) => setFilterValues((current) => ({ ...current, [id]: value }))} />}
      getRowId={(row) => row.id}
      rows={filteredMembers}
    />
  )
}
