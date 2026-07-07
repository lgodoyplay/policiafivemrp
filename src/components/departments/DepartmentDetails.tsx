import { Card } from '@/components/ui/card'
import type { DepartmentPage } from '@/types/department'

type DepartmentDetailsProps = {
  page: DepartmentPage
}

export function DepartmentDetails({ page }: DepartmentDetailsProps) {
  return (
    <section className="grid gap-4">
      <Card description={page.department.descricao} title={`Sobre ${page.department.nome}`} variant="dashboard">
        <p className="whitespace-pre-line text-sm text-[var(--muted)] md:text-base">
          {page.department.historia}
        </p>
      </Card>
    </section>
  )
}
