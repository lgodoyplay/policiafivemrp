import { StatusBadge } from '@/components/admin'
import type { Department } from '@/types/effective'

type DepartmentBadgeProps = {
  department?: Department | null
}

export function DepartmentBadge({ department }: DepartmentBadgeProps) {
  return <StatusBadge cor="neutral" texto={department?.nome ?? 'Sem departamento'} />
}
