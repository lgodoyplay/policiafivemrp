import { AppIcon } from '@/design-system'
import type { MissionVision } from '@/types/institution'

import { ContentCard } from '@/components/institutional/ContentCard'
import { SectionHeader } from '@/components/institutional/SectionHeader'

type MissionVisionSectionProps = {
  content: MissionVision
}

export function MissionVisionSection({ content }: MissionVisionSectionProps) {
  if (!content.active) return null

  return (
    <section className="grid gap-4">
      <SectionHeader title="Missao e Visao" />
      <div className="grid gap-4 md:grid-cols-2">
        <ContentCard
          description={content.missionDescription}
          icon={<AppIcon name={content.missionIcon} />}
          title={content.missionTitle}
        />
        <ContentCard
          description={content.visionDescription}
          icon={<AppIcon name={content.visionIcon} />}
          title={content.visionTitle}
        />
      </div>
    </section>
  )
}
