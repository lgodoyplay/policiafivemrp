import type { TimelineItem } from '@/types/institution'

import { SectionHeader } from '@/components/institutional/SectionHeader'
import { TimelineCard } from '@/components/institutional/TimelineCard'

type TimelineSectionProps = {
  items: TimelineItem[]
}

export function TimelineSection({ items }: TimelineSectionProps) {
  const activeItems = items.filter((item) => item.active).sort((a, b) => a.order - b.order)

  return (
    <section className="grid gap-4">
      <SectionHeader title="Linha do Tempo" />
      <div className="grid gap-4 md:grid-cols-3">
        {activeItems.map((item) => (
          <TimelineCard item={item} key={item.id} />
        ))}
      </div>
    </section>
  )
}
