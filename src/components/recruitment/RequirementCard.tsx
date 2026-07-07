import { Card } from '@/components/ui/card'
import { AppIcon } from '@/design-system'
import type { Requirement } from '@/types/recruitment'

type RequirementCardProps = {
  requirement: Requirement
}

export function RequirementCard({ requirement }: RequirementCardProps) {
  return (
    <Card
      description={requirement.description}
      icon={<AppIcon name={requirement.icon} />}
      title={requirement.title}
      variant="glass"
    />
  )
}
