import { useQuery } from '@tanstack/react-query'

import { departmentService } from '@/services/cms'

export type DepartmentListFilters = {
  search: string
  category: string
  sort: 'ordem' | 'nome'
}

export function useDepartmentsCmsData(filters: DepartmentListFilters) {
  return useQuery({
    queryKey: ['cms', 'departments', filters],
    queryFn: () => departmentService.listDepartments(filters),
  })
}

export function useDepartmentDetailsCmsData(slug: string) {
  return useQuery({
    queryKey: ['cms', 'department-details', slug],
    queryFn: () => departmentService.getDepartmentPageBySlug(slug),
    enabled: Boolean(slug),
  })
}

export function useDepartmentFilterOptions() {
  return useQuery({
    queryKey: ['cms', 'departments-filters'],
    queryFn: departmentService.getDepartmentFilterOptions,
  })
}
