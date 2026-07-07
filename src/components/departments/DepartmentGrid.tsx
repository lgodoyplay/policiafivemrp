import type { Department } from '@/types/department'

import { DepartmentCard } from '@/components/departments/DepartmentCard'

type DepartmentGridProps = {
  departments: Department[]
}

export function DepartmentGrid({ departments }: DepartmentGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {departments.map((department) => (
        <DepartmentCard department={department} key={department.id} />
      ))}
    </div>
  )
}
