import { useQuery } from '@tanstack/react-query'

import { effectiveDepartmentService } from '@/services/effective/departmentService'
import { evaluationService } from '@/services/effective/evaluationService'
import { historyService } from '@/services/effective/historyService'
import { memberService } from '@/services/effective/memberService'
import { rankService } from '@/services/effective/rankService'

export function useEffectiveMembers() {
  return useQuery({
    queryKey: ['effective', 'members'],
    queryFn: memberService.listMembers,
  })
}

export function useEffectiveStructure() {
  return useQuery({
    queryKey: ['effective', 'structure'],
    queryFn: memberService.getStructure,
  })
}

export function useEffectiveMember(id: string) {
  return useQuery({
    queryKey: ['effective', 'member', id],
    queryFn: () => memberService.getMemberById(id),
    enabled: Boolean(id),
  })
}

export function useEffectiveMemberDocuments(id: string) {
  return useQuery({
    queryKey: ['effective', 'member-documents', id],
    queryFn: () => memberService.getMemberDocuments(id),
    enabled: Boolean(id),
  })
}

export function useEffectiveEvaluations(id: string) {
  return useQuery({
    queryKey: ['effective', 'evaluations', id],
    queryFn: () => evaluationService.listEvaluations(id),
    enabled: Boolean(id),
  })
}

export function useEffectiveWarnings(id: string) {
  return useQuery({
    queryKey: ['effective', 'warnings', id],
    queryFn: () => evaluationService.listWarnings(id),
    enabled: Boolean(id),
  })
}

export function useEffectiveRecognitions(id: string) {
  return useQuery({
    queryKey: ['effective', 'recognitions', id],
    queryFn: () => evaluationService.listRecognitions(id),
    enabled: Boolean(id),
  })
}

export function useEffectiveHistory(id: string) {
  return useQuery({
    queryKey: ['effective', 'history', id],
    queryFn: () => historyService.listHistory(id),
    enabled: Boolean(id),
  })
}

export function useEffectivePromotions(id: string) {
  return useQuery({
    queryKey: ['effective', 'promotions', id],
    queryFn: () => historyService.listPromotions(id),
    enabled: Boolean(id),
  })
}

export function useRanks() {
  return useQuery({
    queryKey: ['effective', 'ranks'],
    queryFn: rankService.listRanks,
  })
}

export function useDepartments() {
  return useQuery({
    queryKey: ['effective', 'departments'],
    queryFn: effectiveDepartmentService.listDepartments,
  })
}

export function useUnits() {
  return useQuery({
    queryKey: ['effective', 'units'],
    queryFn: effectiveDepartmentService.listUnits,
  })
}

export function useEffectiveMetrics() {
  return useQuery({
    queryKey: ['effective', 'metrics'],
    queryFn: memberService.getEffectiveDashboardMetrics,
  })
}
