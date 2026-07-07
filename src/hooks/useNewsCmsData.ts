import { useQuery } from '@tanstack/react-query'

import { newsService } from '@/services/cms'
import type { NewsListFilters } from '@/types/news'

export function useNewsPortalConfig() {
  return useQuery({
    queryKey: ['cms', 'news', 'config'],
    queryFn: newsService.getPortalConfig,
  })
}

export function useNewsCategories() {
  return useQuery({
    queryKey: ['cms', 'news', 'categories'],
    queryFn: newsService.getCategories,
  })
}

export function useNewsList(filters: NewsListFilters) {
  return useQuery({
    queryKey: ['cms', 'news', 'list', filters],
    queryFn: () => newsService.listNews(filters),
  })
}

export function useFeaturedNews(limit = 3) {
  return useQuery({
    queryKey: ['cms', 'news', 'featured', limit],
    queryFn: () => newsService.getFeaturedNews(limit),
  })
}

export function useNewsDetails(slug: string) {
  return useQuery({
    queryKey: ['cms', 'news', 'details', slug],
    queryFn: () => newsService.getNewsBySlug(slug),
    enabled: Boolean(slug),
  })
}

export function useRelatedNews(slug: string, categoryId: string) {
  return useQuery({
    queryKey: ['cms', 'news', 'related', slug, categoryId],
    queryFn: () => newsService.getRelatedNews(slug, categoryId),
    enabled: Boolean(slug && categoryId),
  })
}
