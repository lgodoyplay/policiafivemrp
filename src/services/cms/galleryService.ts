import { galleryAlbumsMock, galleryCategoriesMock, galleryImagesMock, gallerySettingsMock } from '@/data/gallery/data'
import type { GalleryItem } from '@/types/cms'
import type { GalleryAlbum, GalleryAlbumsResponse, GalleryCategory, GalleryImage, GalleryListFilters } from '@/types/gallery'

function normalize(value: string) {
  return value.toLowerCase().trim()
}

function getActiveAlbums() {
  return galleryAlbumsMock.filter((item) => item.ativo)
}

function getActiveImages() {
  return galleryImagesMock.filter((item) => item.ativo)
}

function sortByOrder<T extends { ordem: number }>(items: T[]) {
  return [...items].sort((a, b) => a.ordem - b.ordem)
}

export const galleryService = {
  async getGallerySettings() {
    return Promise.resolve(gallerySettingsMock)
  },

  async getCategories(): Promise<GalleryCategory[]> {
    return Promise.resolve(galleryCategoriesMock.filter((item) => item.ativo))
  },

  async listAlbums(filters: GalleryListFilters = {}): Promise<GalleryAlbumsResponse> {
    const page = filters.page ?? 1
    const perPage = filters.perPage ?? 9
    const search = normalize(filters.search ?? '')
    const categoryId = (filters.categoryId ?? '').trim()
    const albumId = (filters.albumId ?? '').trim()

    const filtered = sortByOrder(getActiveAlbums()).filter((album) => {
      if (categoryId && album.categoria_id !== categoryId) return false
      if (albumId && album.id !== albumId) return false

      if (!search) return true
      return normalize(album.titulo).includes(search) || normalize(album.descricao).includes(search)
    })

    const total = filtered.length
    const totalPages = Math.max(1, Math.ceil(total / perPage))
    const start = (page - 1) * perPage
    const end = start + perPage

    return Promise.resolve({
      items: filtered.slice(start, end),
      total,
      page,
      perPage,
      totalPages,
    })
  },

  async getAlbumById(albumId: string): Promise<GalleryAlbum | null> {
    const album = getActiveAlbums().find((item) => item.id === albumId) ?? null
    return Promise.resolve(album)
  },

  async getAlbumImages(albumId: string, search = ''): Promise<GalleryImage[]> {
    const normalizedSearch = normalize(search)
    const sorted = sortByOrder(getActiveImages().filter((item) => item.album_id === albumId))

    if (!normalizedSearch) return Promise.resolve(sorted)

    return Promise.resolve(
      sorted.filter(
        (item) =>
          normalize(item.titulo).includes(normalizedSearch) ||
          normalize(item.descricao).includes(normalizedSearch),
      ),
    )
  },

  async getFeaturedImages(limit = 6) {
    const featured = sortByOrder(getActiveImages().filter((item) => item.destaque))
    return Promise.resolve(featured.slice(0, limit))
  },

  async getFeaturedAlbums(limit = 3) {
    const featured = sortByOrder(getActiveAlbums()).slice(0, limit)
    return Promise.resolve(featured)
  },

  async getAlbumImageCount(albumId: string) {
    return Promise.resolve(getActiveImages().filter((item) => item.album_id === albumId).length)
  },

  async getStorageSchema() {
    return Promise.resolve({
      bucket: 'gallery',
      folders: ['albums', 'images', 'thumbnails'],
      readyForSupabaseStorage: true,
      progressiveLoading: true,
      lazyLoading: true,
    })
  },

  async getMediaManagementSchema() {
    return Promise.resolve({
      actions: [
        'create_album',
        'edit_album',
        'delete_album',
        'add_images',
        'remove_images',
        'reorder_images',
        'set_featured',
        'publish',
      ],
      publicationStatuses: ['rascunho', 'publicado', 'arquivado'],
    })
  },

  async getGalleryItems(): Promise<GalleryItem[]> {
    const categories = await this.getCategories()
    const featuredAlbums = await this.getFeaturedAlbums(3)

    const mapped = featuredAlbums.map((album) => ({
      id: album.id,
      title: album.titulo,
      image: album.imagem_capa,
      category: categories.find((item) => item.id === album.categoria_id)?.nome ?? 'Sem categoria',
      description: album.descricao,
      order: album.ordem,
      active: album.ativo,
    }))

    return Promise.resolve(mapped)
  },
}
