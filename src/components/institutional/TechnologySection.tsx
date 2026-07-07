import { AppIcon } from '@/design-system'
import type { TechnologyFeature } from '@/types/institution'

import { ContentCard } from '@/components/institutional/ContentCard'
import { ImageBanner } from '@/components/institutional/ImageBanner'
import { SectionHeader } from '@/components/institutional/SectionHeader'

type TechnologySectionProps = {
  items: TechnologyFeature[]
}

export function TechnologySection({ items }: TechnologySectionProps) {
  const activeItems = items.filter((item) => item.active).sort((a, b) => a.order - b.order)

  return (
    <section className="grid gap-4">
      <SectionHeader title="Tecnologia Aplicada" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {activeItems.map((item) => (
          <ContentCard
            key={item.id}
            description={item.description}
            icon={<AppIcon name={item.icon} />}
            title={item.title}
          >
            {item.image ? <ImageBanner alt={item.title} className="mt-3 h-24" src={item.image} /> : null}
          </ContentCard>
        ))}
      </div>
    </section>
  )
}
