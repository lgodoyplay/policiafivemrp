import { useQuery } from '@tanstack/react-query'

import { institutionService } from '@/services/cms'

export function useInstitutionCmsData() {
  return useQuery({
    queryKey: ['cms', 'institutional'],
    queryFn: institutionService.getInstitutionalPageData,
  })
}
