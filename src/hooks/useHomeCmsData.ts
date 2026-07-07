import { useQuery } from '@tanstack/react-query'

import {
  departmentService,
  galleryService,
  homeService,
  institutionService,
  newsService,
} from '@/services/cms'
import type { HomeCmsPayload } from '@/types/cms'

export function useHomeCmsData() {
  return useQuery({
    queryKey: ['cms', 'home'],
    queryFn: async (): Promise<HomeCmsPayload> => {
      const [base, about, departments, news, gallery] = await Promise.all([
        homeService.getHomeBaseContent(),
        institutionService.getAboutContent(),
        departmentService.getFeaturedDepartments(),
        newsService.getLatestNews(),
        galleryService.getGalleryItems(),
      ])

      return {
        ...base,
        about,
        departments,
        news,
        gallery,
      }
    },
  })
}

export function usePublicLayoutCmsData() {
  return useQuery({
    queryKey: ['cms', 'public-layout'],
    queryFn: homeService.getPublicLayoutContent,
  })
}
