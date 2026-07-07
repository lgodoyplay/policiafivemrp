import { useEffect, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'

import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { AlbumCard, CategoryFilter, GalleryCTA, GalleryHero, GallerySearch } from '@/components/gallery'
import { Button } from '@/components/ui/button'
import { Select } from '@/components/ui/Select'
import { Skeleton } from '@/components/ui/Skeleton'
import { useGalleryAlbums, useGalleryCategories, useGallerySettings } from '@/hooks/useGalleryCmsData'
import { galleryService } from '@/services/cms'
import { applySeo } from '@/utils/seo'

function GalleryPageSkeleton() {
  return (
    <div className="grid gap-4">
      <Skeleton className="h-64 w-full md:h-80" />
      <Skeleton className="h-24 w-full" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-72 w-full" />
        <Skeleton className="h-72 w-full" />
        <Skeleton className="h-72 w-full" />
      </div>
    </div>
  )
}

export function GalleryPage() {
  const [search, setSearch] = useState('')
  const [categoryId, setCategoryId] = useState('all')
  const [albumId, setAlbumId] = useState('all')
  const [page, setPage] = useState(1)

  const filters = useMemo(
    () => ({
      search,
      page,
      perPage: 6,
      categoryId: categoryId === 'all' ? undefined : categoryId,
      albumId: albumId === 'all' ? undefined : albumId,
    }),
    [albumId, categoryId, page, search],
  )

  const {
    data: settings,
    isLoading: settingsLoading,
    isError: settingsError,
    refetch: refetchSettings,
  } = useGallerySettings()
  const { data: categories = [] } = useGalleryCategories()
  const {
    data: albumsResponse,
    isLoading: albumsLoading,
    isError: albumsError,
    refetch: refetchAlbums,
  } = useGalleryAlbums(filters)

  const { data: albumCounts = {} } = useQuery({
    queryKey: ['cms', 'gallery', 'album-counts', albumsResponse?.items.map((item) => item.id)],
    queryFn: async () => {
      const entries = await Promise.all(
        (albumsResponse?.items ?? []).map(async (album) => {
          const count = await galleryService.getAlbumImageCount(album.id)
          return [album.id, count] as const
        }),
      )

      return Object.fromEntries(entries)
    },
    enabled: Boolean(albumsResponse?.items.length),
  })

  useEffect(() => {
    if (!settings) return

    applySeo({
      title: settings.pageTitle,
      description: settings.pageDescription,
      keywords: ['galeria', 'institucional', 'albuns', 'imagens'],
      socialImage: settings.socialImage,
    })
  }, [settings])

  const onSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const onCategoryChange = (value: string) => {
    setCategoryId(value)
    setPage(1)
  }

  const onAlbumChange = (value: string) => {
    setAlbumId(value)
    setPage(1)
  }

  if (settingsLoading || albumsLoading) return <GalleryPageSkeleton />

  if (settingsError || albumsError || !settings || !albumsResponse) {
    return (
      <ErrorState
        message="Nao foi possivel carregar a galeria institucional."
        onRetry={() => {
          void refetchSettings()
          void refetchAlbums()
        }}
      />
    )
  }

  const canGoPrev = albumsResponse.page > 1
  const canGoNext = albumsResponse.page < albumsResponse.totalPages

  return (
    <div className="grid gap-6">
      <GalleryHero
        description={settings.heroDescription}
        image={settings.socialImage}
        title={settings.heroTitle}
      />

      <section className="grid gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4 md:grid-cols-3">
        <CategoryFilter categories={categories} value={categoryId} onChange={onCategoryChange} />

        <Select
          label="Album"
          options={[
            { label: 'Todos', value: 'all' },
            ...albumsResponse.items.map((item) => ({ label: item.titulo, value: item.id })),
          ]}
          value={albumId}
          onChange={(event) => onAlbumChange(event.target.value)}
        />

        <GallerySearch label="Pesquisa" value={search} onChange={onSearchChange} />
      </section>

      {albumsResponse.items.length === 0 ? (
        <EmptyState description="Nenhuma imagem encontrada." title="Sem resultados na galeria" />
      ) : (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {albumsResponse.items.map((album) => (
            <AlbumCard
              key={album.id}
              album={album}
              category={categories.find((item) => item.id === album.categoria_id)}
              imageCount={albumCounts[album.id] ?? 0}
            />
          ))}
        </section>
      )}

      <section className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4">
        <p className="text-sm text-[var(--muted)]">
          Pagina {albumsResponse.page} de {albumsResponse.totalPages} | {albumsResponse.total} albuns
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

      <GalleryCTA
        buttonLabel={settings.ctaButtonLabel}
        buttonLink={settings.ctaButtonLink}
        description={settings.ctaDescription}
        title={settings.ctaTitle}
      />
    </div>
  )
}
