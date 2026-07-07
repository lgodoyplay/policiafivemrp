import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'

import { DepartmentGrid } from '@/components/departments/DepartmentGrid'
import { DepartmentHero } from '@/components/departments/DepartmentHero'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/Select'
import { Skeleton } from '@/components/ui/Skeleton'
import { useDepartmentFilterOptions, useDepartmentsCmsData } from '@/hooks/useDepartmentsCmsData'
import { applySeo } from '@/utils/seo'

function DepartmentsSkeleton() {
  return (
    <div className="grid gap-4">
      <Skeleton className="h-44 w-full" />
      <Skeleton className="h-24 w-full" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    </div>
  )
}

export function DepartmentsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('todas')
  const [sort, setSort] = useState<'ordem' | 'nome'>('ordem')

  const filters = useMemo(
    () => ({ search, category, sort }),
    [search, category, sort],
  )

  const { data, isLoading, isError, refetch } = useDepartmentsCmsData(filters)
  const { data: filterOptions } = useDepartmentFilterOptions()

  useEffect(() => {
    applySeo({
      title: 'Departamentos | Sistema Inteligente Policial',
      description:
        'Conheca as areas responsaveis pela organizacao e funcionamento institucional.',
      keywords: ['departamentos', 'unidades', 'estrutura institucional'],
      socialImage:
        'https://images.unsplash.com/photo-1494172961521-33799ddd43a5?auto=format&fit=crop&w=1200&q=80',
    })
  }, [])

  if (isLoading) {
    return <DepartmentsSkeleton />
  }

  if (isError || !data) {
    return <ErrorState message="Nao foi possivel carregar os departamentos." onRetry={refetch} />
  }

  return (
    <motion.div animate={{ opacity: 1, y: 0 }} className="grid gap-6" initial={{ opacity: 0, y: 10 }}>
      <DepartmentHero
        description="Conheca as areas responsaveis pela organizacao e funcionamento institucional."
        image="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80"
        title="Departamentos"
      />

      <section className="grid gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4 md:grid-cols-3">
        <Input
          label="Pesquisa por nome"
          placeholder="Buscar departamento"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <Select
          label="Filtro por categoria"
          options={[
            { label: 'Todas', value: 'todas' },
            ...(filterOptions?.categories ?? []).map((item) => ({ label: item, value: item })),
          ]}
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        />

        <Select
          label="Ordenacao"
          options={[
            { label: 'Ordem institucional', value: 'ordem' },
            { label: 'Nome (A-Z)', value: 'nome' },
          ]}
          value={sort}
          onChange={(event) => setSort(event.target.value as 'ordem' | 'nome')}
        />
      </section>

      {data.length === 0 ? (
        <EmptyState
          description="Ajuste a pesquisa ou filtros para encontrar novos resultados."
          title="Nenhum departamento encontrado."
        />
      ) : (
        <DepartmentGrid departments={data} />
      )}
    </motion.div>
  )
}
