import { lazy, Suspense, useEffect } from 'react'

import { ErrorState } from '@/components/common/ErrorState'
import { EmptyState } from '@/components/common/EmptyState'
import { Skeleton } from '@/components/ui/Skeleton'
import { useHomeCmsData } from '@/hooks/useHomeCmsData'
import { applySeo } from '@/utils/seo'

const HeroSection = lazy(() => import('@/components/home/HeroSection').then((m) => ({ default: m.HeroSection })))
const AboutSection = lazy(() => import('@/components/home/AboutSection').then((m) => ({ default: m.AboutSection })))
const StatisticsSection = lazy(() =>
  import('@/components/home/StatisticsSection').then((m) => ({ default: m.StatisticsSection })),
)
const DepartmentsSection = lazy(() =>
  import('@/components/home/DepartmentsSection').then((m) => ({ default: m.DepartmentsSection })),
)
const RecruitmentSection = lazy(() =>
  import('@/components/home/RecruitmentSection').then((m) => ({ default: m.RecruitmentSection })),
)
const NewsSection = lazy(() => import('@/components/home/NewsSection').then((m) => ({ default: m.NewsSection })))
const GallerySection = lazy(() =>
  import('@/components/home/GallerySection').then((m) => ({ default: m.GallerySection })),
)
const FinalCTASection = lazy(() =>
  import('@/components/home/FinalCTASection').then((m) => ({ default: m.FinalCTASection })),
)

function HomeSkeleton() {
  return (
    <div className="grid gap-4">
      <Skeleton className="h-52 w-full" />
      <Skeleton className="h-36 w-full" />
      <Skeleton className="h-36 w-full" />
    </div>
  )
}

export function HomePage() {
  const { data, isLoading, isError, refetch } = useHomeCmsData()

  useEffect(() => {
    if (data?.seo) {
      applySeo(data.seo)
    }
  }, [data?.seo])

  if (isLoading) {
    return <HomeSkeleton />
  }

  if (isError || !data) {
    return <ErrorState message="Nao foi possivel carregar o conteudo da Home." onRetry={refetch} />
  }

  const hasAnyActiveSection =
    data.hero.active ||
    data.about.active ||
    data.recruitment.active ||
    data.finalCta.active ||
    data.statistics.some((item) => item.active) ||
    data.departments.some((item) => item.active) ||
    data.news.some((item) => item.active) ||
    data.gallery.some((item) => item.active)

  if (!hasAnyActiveSection) {
    return (
      <EmptyState
        description="A equipe administrativa ainda nao publicou conteudo para esta pagina."
        title="Home indisponivel"
      />
    )
  }

  return (
    <Suspense fallback={<HomeSkeleton />}>
      <div className="grid gap-6 md:gap-8">
        <HeroSection content={data.hero} />
        <AboutSection content={data.about} />
        <StatisticsSection items={data.statistics} />
        <DepartmentsSection items={data.departments} />
        <RecruitmentSection content={data.recruitment} />
        <NewsSection items={data.news} />
        <GallerySection items={data.gallery} />
        <FinalCTASection content={data.finalCta} />
      </div>
    </Suspense>
  )
}
