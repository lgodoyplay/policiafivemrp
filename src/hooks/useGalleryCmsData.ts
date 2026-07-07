import { useQuery } from '@tanstack/react-query'

import { galleryService } from '@/services/cms'
import type { GalleryListFilters } from '@/types/gallery'

export function useGallerySettings() {
  return useQuery({
    queryKey: ['cms', 'gallery', 'settings'],
    queryFn: galleryService.getGallerySettings,
  })
}

export function useGalleryCategories() {
  return useQuery({
    queryKey: ['cms', 'gallery', 'categories'],
    queryFn: galleryService.getCategories,
  })
}

export function useGalleryAlbums(filters: GalleryListFilters) {
  return useQuery({
    queryKey: ['cms', 'gallery', 'albums', filters],
    queryFn: () => galleryService.listAlbums(filters),
  })
}

export function useGalleryAlbum(albumId: string) {
  return useQuery({
    queryKey: ['cms', 'gallery', 'album', albumId],
    queryFn: () => galleryService.getAlbumById(albumId),
    enabled: Boolean(albumId),
  })
}

export function useGalleryImages(albumId: string, search = '') {
  return useQuery({
    queryKey: ['cms', 'gallery', 'images', albumId, search],
    queryFn: () => galleryService.getAlbumImages(albumId, search),
    enabled: Boolean(albumId),
  })
}

export function useGalleryFeaturedImages(limit = 6) {
  return useQuery({
    queryKey: ['cms', 'gallery', 'featured-images', limit],
    queryFn: () => galleryService.getFeaturedImages(limit),
  })
}
