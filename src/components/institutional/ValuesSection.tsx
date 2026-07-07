import { AppIcon } from '@/design-system'
import type { ValueItem } from '@/types/institution'

import { ContentCard } from '@/components/institutional/ContentCard'
import { SectionHeader } from '@/components/institutional/SectionHeader'

type ValuesSectionProps = {
  items: ValueItem[]
}

export function ValuesSection({ items }: ValuesSectionProps) {
  const activeValues = items.filter((item) => item.active).sort((a, b) => a.order - b.order)

  return (
    <section className="grid gap-4">
      <SectionHeader title="Valores Institucionais" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {activeValues.map((item) => (
          <ContentCard
            key={item.id}
            description={item.description}
            icon={<AppIcon name={item.icon} />}
            title={item.title}
          />
        ))}
      </div>
    </section>
  )
}
