import { Card } from '@/components/ui/card'
import type { Evaluation } from '@/types/effective'

type EvaluationCardProps = {
  evaluation: Evaluation
}

export function EvaluationCard({ evaluation }: EvaluationCardProps) {
  return (
    <Card description={evaluation.observacao} title={evaluation.categoria} variant="default">
      <div className="flex items-center justify-between gap-2 text-sm">
        <strong className="text-[var(--text-strong)]">Nota {evaluation.nota.toFixed(1)}</strong>
        <span className="text-[var(--muted)]">{evaluation.data}</span>
      </div>
      <p className="mt-2 text-sm text-[var(--muted)]">Avaliador: {evaluation.avaliador}</p>
    </Card>
  )
}
