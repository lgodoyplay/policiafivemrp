import { useEffect } from 'react'

import { ErrorState } from '@/components/common/ErrorState'
import { EmptyState } from '@/components/common/EmptyState'
import { InstitutionalCTA } from '@/components/institutional/InstitutionalCTA'
import { InstitutionalHero } from '@/components/institutional/InstitutionalHero'
import { HistorySection } from '@/components/institutional/HistorySection'
import { LeadershipSection } from '@/components/institutional/LeadershipSection'
import { MissionVisionSection } from '@/components/institutional/MissionVisionSection'
import { StructureSection } from '@/components/institutional/StructureSection'
import { TechnologySection } from '@/components/institutional/TechnologySection'
import { TimelineSection } from '@/components/institutional/TimelineSection'
import { ValuesSection } from '@/components/institutional/ValuesSection'
import { Skeleton } from '@/components/ui/Skeleton'
import { useInstitutionCmsData } from '@/hooks/useInstitutionCmsData'
import { applySeo } from '@/utils/seo'

function InstitutionalSkeleton() {
  return (
    <div className="grid gap-4">
      <Skeleton className="h-64 w-full" />
      <Skeleton className="h-44 w-full" />
      <Skeleton className="h-44 w-full" />
    </div>
  )
}

export function InstitutionalPage() {
  const { data, isLoading, isError, refetch } = useInstitutionCmsData()

  useEffect(() => {
    if (data?.seo) {
      applySeo({
        title: data.seo.title,
        description: data.seo.description,
        keywords: data.seo.keywords,
        socialImage: data.seo.socialImage,
      })
    }
  }, [data?.seo])

  if (isLoading) {
    return <InstitutionalSkeleton />
  }

  if (isError || !data) {
    return (
      <ErrorState message="Nao foi possivel carregar o conteudo institucional." onRetry={refetch} />
    )
  }

  const hasVisibleContent =
    data.info.hero.active ||
    data.missionVision.active ||
    data.values.some((item) => item.active) ||
    data.structure.some((item) => item.active) ||
    data.leaders.some((item) => item.active) ||
    data.timeline.some((item) => item.active) ||
    data.technologies.some((item) => item.active)

  if (!hasVisibleContent) {
    return (
      <EmptyState
        description="A equipe administrativa ainda nao publicou informacoes institucionais."
        title="Conteudo institucional indisponivel"
      />
    )
  }

  return (
    <div className="grid gap-8">
      <InstitutionalHero content={data.info.hero} />
      <HistorySection
        image={data.info.historyImage}
        text={data.info.historyText}
        title={data.info.historyTitle}
      />
      <MissionVisionSection content={data.missionVision} />
      <ValuesSection items={data.values} />
      <StructureSection items={data.structure} />
      <LeadershipSection leaders={data.leaders} />
      <TimelineSection items={data.timeline} />
      <TechnologySection items={data.technologies} />
      <InstitutionalCTA
        buttons={data.info.ctaButtons}
        description={data.info.ctaDescription}
        image={data.info.ctaImage}
        title={data.info.ctaTitle}
      />
    </div>
  )
}
