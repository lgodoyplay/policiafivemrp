import { useEffect, useMemo, useState } from 'react'

import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import {
  NewsCategoryFilter,
  NewsGrid,
  NewsHero,
  NewsSearchBar,
} from '@/components/news'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/Skeleton'
import {
  useFeaturedNews,
  useNewsCategories,
  useNewsList,
  useNewsPortalConfig,
} from '@/hooks/useNewsCmsData'
import { applySeo } from '@/utils/seo'

function NewsPageSkeleton() {
  return (
    <div className="grid gap-4">
      <Skeleton className="h-64 w-full md:h-80" />
      <Skeleton className="h-24 w-full" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Skeleton className="h-72 w-full" />
        <Skeleton className="h-72 w-full" />
        <Skeleton className="h-72 w-full" />
      </div>
    </div>
  )
}

export function NewsPage() {
  const [search, setSearch] = useState('')
  const [categoryId, setCategoryId] = useState('all')
  const [page, setPage] = useState(1)

  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const handleCategoryChange = (value: string) => {
    setCategoryId(value)
    setPage(1)
  }

  const filters = useMemo(
    () => ({
      search,
      categoryId: categoryId === 'all' ? undefined : categoryId,
      page,
      perPage: 6,
      sort: 'recentes' as const,
    }),
    [categoryId, page, search],
  )

  const { data: config, isLoading: configLoading, isError: configError, refetch: refetchConfig } = useNewsPortalConfig()
  const { data: categories = [] } = useNewsCategories()
  const {
    data: listResponse,
    isLoading: listLoading,
    isError: listError,
    refetch: refetchList,
  } = useNewsList(filters)
  const { data: featured = [] } = useFeaturedNews(3)

  useEffect(() => {
    if (!config) return

    applySeo({
      title: config.pageTitle,
      description: config.pageDescription,
      keywords: ['noticias', 'institucional', 'comunicados'],
      socialImage: config.socialImage,
    })
  }, [config])

  if (configLoading || listLoading) return <NewsPageSkeleton />
  if (configError || listError || !config || !listResponse) {
    return <ErrorState message="Nao foi possivel carregar o portal de noticias." onRetry={() => { void refetchConfig(); void refetchList() }} />
  }

  const canGoPrev = listResponse.page > 1
  const canGoNext = listResponse.page < listResponse.totalPages

  return (
    <div className="grid gap-6">
      <NewsHero description={config.heroDescription} image={config.socialImage} title={config.heroTitle} />

      {featured.length > 0 && (
        <section className="grid gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4">
          <h2 className="text-subheading text-[var(--text-strong)]">{config.featuredTitle}</h2>
          <NewsGrid categories={categories} items={featured} />
        </section>
      )}

      <section className="grid gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4 md:grid-cols-2">
        <NewsSearchBar value={search} onChange={handleSearchChange} />
        <NewsCategoryFilter
          categories={categories}
          value={categoryId}
          onChange={handleCategoryChange}
        />
      </section>

      {listResponse.items.length === 0 ? (
        <EmptyState
          description="Tente alterar os filtros para encontrar outros resultados."
          title="Nenhuma noticia encontrada"
        />
      ) : (
        <NewsGrid categories={categories} items={listResponse.items} />
      )}

      <section className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4">
        <p className="text-sm text-[var(--muted)]">
          Pagina {listResponse.page} de {listResponse.totalPages} | {listResponse.total} noticias
        </p>

        <div className="flex items-center gap-2">
          <Button disabled={!canGoPrev} size="sm" variant="outline" onClick={() => setPage((prev) => prev - 1)}>
            Anterior
          </Button>
          <Button disabled={!canGoNext} size="sm" variant="outline" onClick={() => setPage((prev) => prev + 1)}>
            Proxima
          </Button>
        </div>
      </section>
    </div>
  )
}
