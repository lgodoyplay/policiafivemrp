import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { GalleryGrid, GallerySearch, Lightbox } from '@/components/gallery'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/Skeleton'
import { useGalleryAlbum, useGalleryCategories, useGalleryImages } from '@/hooks/useGalleryCmsData'
import { applySeo } from '@/utils/seo'

function AlbumDetailsSkeleton() {
  return (
    <div className="grid gap-4">
      <Skeleton className="h-10 w-40" />
      <Skeleton className="h-40 w-full" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    </div>
  )
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('pt-BR')
}

export function AlbumDetailsPage() {
  const { album = '' } = useParams()
  const [search, setSearch] = useState('')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const { data: albumData, isLoading: albumLoading, isError: albumError, refetch: refetchAlbum } = useGalleryAlbum(album)
  const {
    data: images = [],
    isLoading: imagesLoading,
    isError: imagesError,
    refetch: refetchImages,
  } = useGalleryImages(album, search)
  const { data: categories = [] } = useGalleryCategories()

  useEffect(() => {
    if (!albumData) return

    applySeo({
      title: `${albumData.titulo} | Galeria Institucional | Sistema Inteligente Policial`,
      description: albumData.descricao,
      keywords: ['galeria', albumData.titulo, 'album institucional'],
      socialImage: albumData.imagem_capa,
    })
  }, [albumData])

  const onOpenImage = (index: number) => {
    setCurrentIndex(index)
    setLightboxOpen(true)
  }

  const onPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const onNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length)
  }

  if (albumLoading || imagesLoading) return <AlbumDetailsSkeleton />

  if (albumError || imagesError) {
    return (
      <ErrorState
        message="Nao foi possivel carregar o album solicitado."
        onRetry={() => {
          void refetchAlbum()
          void refetchImages()
        }}
      />
    )
  }

  if (!albumData) {
    return (
      <EmptyState
        description="O album informado nao existe ou nao esta publicado."
        title="Album nao encontrado"
      />
    )
  }

  const category = categories.find((item) => item.id === albumData.categoria_id)

  return (
    <div className="grid gap-4">
      <div>
        <Link to="/galeria">
          <Button size="sm" variant="outline">
            Voltar para galeria
          </Button>
        </Link>
      </div>

      <section className="grid gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-caption text-[var(--muted)]">
          <Badge>{category?.nome ?? 'Sem categoria'}</Badge>
          <time>{formatDate(albumData.data)}</time>
        </div>

        <h1 className="text-2xl font-semibold text-[var(--text-strong)] md:text-3xl">{albumData.titulo}</h1>
        <p className="text-sm text-[var(--muted)] md:text-base">{albumData.descricao}</p>
      </section>

      <section className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4">
        <GallerySearch label="Pesquisar imagens no album" value={search} onChange={setSearch} />
      </section>

      {images.length === 0 ? (
        <EmptyState description="Nenhuma imagem encontrada." title="Album sem imagens visiveis" />
      ) : (
        <GalleryGrid images={images} onOpenImage={onOpenImage} />
      )}

      <Lightbox
        currentIndex={currentIndex}
        images={images}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={onNext}
        onPrev={onPrev}
      />
    </div>
  )
}
