import type { OrganizationStructure } from '@/types/institution'

import { OrganizationTree } from '@/components/institutional/OrganizationTree'
import { SectionHeader } from '@/components/institutional/SectionHeader'

type StructureSectionProps = {
  items: OrganizationStructure[]
}

export function StructureSection({ items }: StructureSectionProps) {
  return (
    <section className="grid gap-4">
      <SectionHeader
        title="Estrutura Institucional"
        subtitle="Modelo organizacional dinamico preparado para niveis infinitos."
      />
      <OrganizationTree items={items} />
    </section>
  )
}
