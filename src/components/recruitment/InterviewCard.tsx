import { Card } from '@/components/ui/card'
import type { Interview } from '@/types/recruitment'

type InterviewCardProps = {
  interview: Interview
}

export function InterviewCard({ interview }: InterviewCardProps) {
  return (
    <Card
      description={`Responsavel: ${interview.interviewer}`}
      title={`${new Date(interview.date).toLocaleDateString('pt-BR')} - ${interview.time}`}
    >
      <p className="text-caption text-[var(--muted)]">Status: {interview.status}</p>
    </Card>
  )
}
