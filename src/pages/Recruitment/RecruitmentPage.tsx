import { useEffect } from 'react'
import { Link } from 'react-router-dom'

import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { ProcessTimeline } from '@/components/recruitment/ProcessTimeline'
import { RecruitmentHero } from '@/components/recruitment/RecruitmentHero'
import { RequirementCard } from '@/components/recruitment/RequirementCard'
import { VacancyCard } from '@/components/recruitment/VacancyCard'
import { SectionHeader } from '@/components/institutional/SectionHeader'
import { Skeleton } from '@/components/ui/Skeleton'
import { Button } from '@/components/ui/button'
import { useRecruitmentCmsData } from '@/hooks/useRecruitmentCmsData'
import { applySeo } from '@/utils/seo'

function RecruitmentSkeleton() {
  return (
    <div className="grid gap-4">
      <Skeleton className="h-52 w-full" />
      <Skeleton className="h-36 w-full" />
      <Skeleton className="h-36 w-full" />
    </div>
  )
}

export function RecruitmentPage() {
  const { data, isLoading, isError, refetch } = useRecruitmentCmsData()

  useEffect(() => {
    if (!data?.config) return

    applySeo({
      title: data.config.seoTitle,
      description: data.config.seoDescription,
      keywords: data.config.seoKeywords,
      socialImage: data.config.seoSocialImage,
    })
  }, [data?.config])

  if (isLoading) return <RecruitmentSkeleton />
  if (isError || !data) {
    return <ErrorState message="Falha ao carregar as informacoes de recrutamento." onRetry={refetch} />
  }

  return (
    <div className="grid gap-8">
      <RecruitmentHero
        buttonLabel={data.config.heroButtonLabel}
        buttonLink={data.config.heroButtonLink}
        description={data.config.heroDescription}
        image={data.config.heroImage}
        title={data.config.heroTitle}
      />

      <section className="grid gap-4">
        <SectionHeader title="Requisitos" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.requirements.map((item) => (
            <RequirementCard key={item.id} requirement={item} />
          ))}
        </div>
      </section>

      <section className="grid gap-4">
        <SectionHeader title="Processo seletivo" />
        <ProcessTimeline steps={data.steps} />
      </section>

      <section className="grid gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SectionHeader title="Vagas disponiveis" />
          <Link to="/recrutamento/inscricao">
            <Button>Iniciar inscricao</Button>
          </Link>
        </div>

        {data.vacancies.length === 0 ? (
          <EmptyState
            description="As vagas podem ser publicadas pelo painel administrativo futuramente."
            title="Nenhuma vaga aberta no momento"
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data.vacancies.map((vacancy) => (
              <VacancyCard key={vacancy.id} vacancy={vacancy} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
