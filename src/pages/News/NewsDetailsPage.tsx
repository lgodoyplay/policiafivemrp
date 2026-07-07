import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'

import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { NewsDetails, RelatedNews, ShareButtons } from '@/components/news'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/Skeleton'
import { useNewsDetails, useRelatedNews } from '@/hooks/useNewsCmsData'
import { applySeo } from '@/utils/seo'

function DetailsSkeleton() {
  return (
    <div className="grid gap-4">
      <Skeleton className="h-10 w-44" />
      <Skeleton className="h-96 w-full" />
      <Skeleton className="h-40 w-full" />
    </div>
  )
}

export function NewsDetailsPage() {
  const { slug = '' } = useParams()
  const { data, isLoading, isError, refetch } = useNewsDetails(slug)

  const categoryId = data?.article.categoriaId ?? ''
  const { data: related = [] } = useRelatedNews(slug, categoryId)

  useEffect(() => {
    if (!data?.article) return

    applySeo({
      title: data.article.seo.title,
      description: data.article.seo.description,
      keywords: data.article.seo.keywords,
      socialImage: data.article.seo.socialImage,
    })
  }, [data?.article])

  if (isLoading) return <DetailsSkeleton />
  if (isError) return <ErrorState message="Nao foi possivel carregar a noticia." onRetry={refetch} />
  if (!data?.article) {
    return (
      <EmptyState
        description="A noticia solicitada nao existe ou nao esta mais disponivel."
        title="Noticia nao encontrada"
      />
    )
  }

  return (
    <div className="grid gap-4">
      <div>
        <Link to="/noticias">
          <Button size="sm" variant="outline">
            Voltar para noticias
          </Button>
        </Link>
      </div>

      <NewsDetails article={data.article} category={data.category} />
      <ShareButtons title={data.article.titulo} />
      <RelatedNews items={related} />
    </div>
  )
}
