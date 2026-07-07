import { useNavigate } from 'react-router-dom'

import { CandidateStatus } from '@/components/recruitment/CandidateStatus'
import { InterviewCard } from '@/components/recruitment/InterviewCard'
import { ResultCard } from '@/components/recruitment/ResultCard'
import { TestCard } from '@/components/recruitment/TestCard'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/Skeleton'
import { Button } from '@/components/ui/button'
import { useCandidateDashboardData } from '@/hooks/useRecruitmentCmsData'
import { recruitmentService } from '@/services/cms/recruitmentService'

function CandidateDashboardSkeleton() {
  return (
    <div className="grid gap-4">
      <Skeleton className="h-40 w-full" />
      <Skeleton className="h-36 w-full" />
      <Skeleton className="h-36 w-full" />
    </div>
  )
}

export function CandidateDashboardPage() {
  const navigate = useNavigate()
  const authenticated = recruitmentService.isCandidateAuthenticated()
  const { data, isLoading, isError, refetch } = useCandidateDashboardData(authenticated)

  if (isLoading) return <CandidateDashboardSkeleton />
  if (isError || !data) {
    return <ErrorState message="Nao foi possivel carregar o painel do candidato." onRetry={refetch} />
  }

  return (
    <div className="grid gap-4">
      <Card description={data.profile.email} title={data.profile.fullName} variant="dashboard">
        <div className="flex flex-wrap items-center gap-2">
          <CandidateStatus status={data.profile.status} />
          <span className="text-caption text-[var(--muted)]">Etapa atual: {data.profile.currentStep}</span>
        </div>
      </Card>

      <Card title="Proximas etapas">
        <ul className="grid gap-2 text-sm text-[var(--muted)]">
          {data.nextSteps.map((step) => (
            <li key={step.id}>{step.title}</li>
          ))}
        </ul>
      </Card>

      <section className="grid gap-3 md:grid-cols-2">
        {data.interviews.map((interview) => (
          <InterviewCard interview={interview} key={interview.id} />
        ))}
      </section>

      <section className="grid gap-3 md:grid-cols-2">
        {data.exams.map((exam) => (
          <TestCard exam={exam} key={exam.id} />
        ))}
      </section>

      <ResultCard result={data.result} />

      <Card title="Mensagens">
        {data.messages.length ? (
          <ul className="grid gap-2">
            {data.messages.map((message) => (
              <li className="text-sm text-[var(--muted)]" key={message.id}>
                <strong className="text-[var(--text-strong)]">{message.title}</strong>: {message.body}
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState description="Nenhuma mensagem publicada ate o momento." title="Sem mensagens" />
        )}
      </Card>

      <Button
        variant="outline"
        onClick={async () => {
          await recruitmentService.candidateLogout()
          navigate('/candidato/login')
        }}
      >
        Sair
      </Button>
    </div>
  )
}
