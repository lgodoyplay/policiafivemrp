import type { LeaderProfile } from '@/types/institution'

import { LeaderCard } from '@/components/institutional/LeaderCard'
import { SectionHeader } from '@/components/institutional/SectionHeader'

type LeadershipSectionProps = {
  leaders: LeaderProfile[]
}

export function LeadershipSection({ leaders }: LeadershipSectionProps) {
  const activeLeaders = leaders.filter((leader) => leader.active).sort((a, b) => a.order - b.order)

  return (
    <section className="grid gap-4">
      <SectionHeader title="Gestao Institucional" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {activeLeaders.map((leader) => (
          <LeaderCard key={leader.id} leader={leader} />
        ))}
      </div>
    </section>
  )
}
