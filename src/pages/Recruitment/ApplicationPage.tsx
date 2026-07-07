import { useState } from 'react'

import { ApplicationForm } from '@/components/recruitment/ApplicationForm'
import { Alert } from '@/components/ui/Alert'
import { Card } from '@/components/ui/card'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { useRecruitmentApplicationFields } from '@/hooks/useRecruitmentCmsData'

function ApplicationSkeleton() {
  return (
    <div className="grid gap-4">
      <Skeleton className="h-40 w-full" />
      <Skeleton className="h-72 w-full" />
    </div>
  )
}

export function ApplicationPage() {
  const [submitted, setSubmitted] = useState(false)
  const { data, isLoading, isError, refetch } = useRecruitmentApplicationFields()

  if (isLoading) return <ApplicationSkeleton />
  if (isError) {
    return <ErrorState message="Nao foi possivel carregar o formulario." onRetry={refetch} />
  }
  if (!data || data.length === 0) {
    return (
      <EmptyState
        description="Configure campos do formulario no CMS administrativo para disponibilizar inscricoes."
        title="Formulario indisponivel"
      />
    )
  }

  return (
    <div className="grid gap-4">
      <Card
        description="Formulario dinamico gerenciado pelo CMS administrativo."
        title="Inscricao de candidato"
        variant="dashboard"
      />

      {submitted ? (
        <Alert
          message="Seu cadastro foi registrado. Acompanhe atualizacoes na area do candidato."
          title="Inscricao enviada"
          variant="success"
        />
      ) : null}

      <Card title="Formulario de inscricao">
        <ApplicationForm fields={data} onSubmitted={() => setSubmitted(true)} />
      </Card>
    </div>
  )
}
