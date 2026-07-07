import { Card } from '@/components/ui/card'
import type { Exam } from '@/types/recruitment'

type TestCardProps = {
  exam: Exam
}

export function TestCard({ exam }: TestCardProps) {
  return (
    <Card description={exam.description} title={exam.title}>
      <p className="text-caption text-[var(--muted)]">
        Tempo: {exam.durationMinutes} min | Questoes: {exam.questionCount} | Status: {exam.status}
      </p>
    </Card>
  )
}
