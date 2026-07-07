import { useQuery } from '@tanstack/react-query'

import { recruitmentService } from '@/services/cms/recruitmentService'

export function useRecruitmentCmsData() {
  return useQuery({
    queryKey: ['cms', 'recruitment-public'],
    queryFn: async () => {
      const [config, requirements, steps, vacancies] = await Promise.all([
        recruitmentService.getRecruitmentConfig(),
        recruitmentService.getRequirements(),
        recruitmentService.getRecruitmentSteps(),
        recruitmentService.getOpenVacancies(),
      ])

      return { config, requirements, steps, vacancies }
    },
  })
}

export function useRecruitmentApplicationFields() {
  return useQuery({
    queryKey: ['cms', 'recruitment-fields'],
    queryFn: recruitmentService.getApplicationFields,
  })
}

export function useCandidateDashboardData(enabled: boolean) {
  return useQuery({
    queryKey: ['cms', 'candidate-dashboard'],
    queryFn: recruitmentService.getCandidateDashboard,
    enabled,
  })
}
