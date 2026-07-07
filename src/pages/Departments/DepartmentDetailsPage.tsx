import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link, useParams } from 'react-router-dom'

import { DepartmentCTA } from '@/components/departments/DepartmentCTA'
import { DepartmentDetails } from '@/components/departments/DepartmentDetails'
import { DepartmentHero } from '@/components/departments/DepartmentHero'
import { DivisionCard } from '@/components/departments/DivisionCard'
import { OrganizationTree } from '@/components/departments/OrganizationTree'
import { UnitCard } from '@/components/departments/UnitCard'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { SectionHeader } from '@/components/institutional/SectionHeader'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/Skeleton'
import { useDepartmentDetailsCmsData } from '@/hooks/useDepartmentsCmsData'
import { applySeo } from '@/utils/seo'

function DepartmentDetailsSkeleton() {
  return (
    <div className="grid gap-4">
      <Skeleton className="h-44 w-full" />
      <Skeleton className="h-36 w-full" />
      <Skeleton className="h-36 w-full" />
    </div>
  )
}

export function DepartmentDetailsPage() {
  const { slug = '' } = useParams()
  const { data, isLoading, isError, refetch } = useDepartmentDetailsCmsData(slug)

  useEffect(() => {
    if (!data) return

    applySeo({
      title: data.seo.title,
      description: data.seo.description,
      keywords: ['departamento', data.department.nome.toLowerCase(), 'institucional'],
      socialImage: data.seo.socialImage,
    })
  }, [data])

  if (isLoading) {
    return <DepartmentDetailsSkeleton />
  }

  if (isError) {
    return <ErrorState message="Falha ao carregar os detalhes do departamento." onRetry={refetch} />
  }

  if (!data) {
    return (
      <EmptyState
        description="Verifique o endereco da pagina ou retorne para listagem de departamentos."
        title="Departamento nao encontrado"
      />
    )
  }

  return (
    <motion.div animate={{ opacity: 1, y: 0 }} className="grid gap-6" initial={{ opacity: 0, y: 10 }}>
      <DepartmentHero
        description={data.department.descricao}
        image={data.department.imagemPrincipal ?? data.department.imagem}
        title={`${data.department.nome} (${data.department.sigla})`}
      />

      <DepartmentDetails page={data} />

      <section className="grid gap-4">
        <SectionHeader title="Areas de atuacao" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data.areasAtuacao.map((area) => (
            <Card description={area.descricao} key={area.id} title={area.area} variant="glass" />
          ))}
        </div>
      </section>

      <section className="grid gap-4">
        <SectionHeader title="Divisoes" />
        {data.divisions.length === 0 ? (
          <EmptyState description="Sem divisoes cadastradas neste departamento." title="Divisoes indisponiveis" />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {data.divisions.map((division) => (
              <DivisionCard division={division} key={division.id} />
            ))}
          </div>
        )}
      </section>

      <section className="grid gap-4">
        <SectionHeader title="Unidades" />
        {data.units.length === 0 ? (
          <EmptyState description="Sem unidades vinculadas a este departamento." title="Unidades indisponiveis" />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data.units.map((unit) => (
              <UnitCard key={unit.id} unit={unit} />
            ))}
          </div>
        )}
      </section>

      <section className="grid gap-4">
        <SectionHeader title="Estrutura hierarquica" subtitle="Departamento -> Divisoes -> Unidades" />
        <OrganizationTree nodes={data.organizationTree} />
      </section>

      <DepartmentCTA
        description="Acompanhe oportunidades abertas e iniciativas de ingresso institucional."
        title="Conheca nossas oportunidades"
      />

      <div>
        <Link to="/departamentos">
          <Button variant="ghost">Voltar para departamentos</Button>
        </Link>
      </div>
    </motion.div>
  )
}
