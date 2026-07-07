import { Card } from '@/components/ui/card'
import type { RecruitmentStep } from '@/types/recruitment'

type ProcessTimelineProps = {
  steps: RecruitmentStep[]
}

export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  return (
    <div className="grid gap-3 md:grid-cols-5">
      {steps.map((step, index) => (
        <Card
          description={step.description}
          key={step.id}
          title={`${index + 1}. ${step.title}`}
          variant="dashboard"
        />
      ))}
    </div>
  )
}
