import { Card } from '@/components/ui/card'
import type { Result } from '@/types/recruitment'

type ResultCardProps = {
  result: Result
}

export function ResultCard({ result }: ResultCardProps) {
  return (
    <Card description={result.notes} title="Resultado final" variant="dashboard">
      <p className="text-sm text-[var(--muted)]">
        Status: {result.finalStatus} | Publicado em: {new Date(result.publishedAt).toLocaleDateString('pt-BR')}
      </p>
    </Card>
  )
}
