import { Card } from '@/components/ui/card'
import type { Recognition } from '@/types/effective'

type RecognitionCardProps = {
  recognition: Recognition
}

export function RecognitionCard({ recognition }: RecognitionCardProps) {
  return (
    <Card description={recognition.descricao} title={recognition.titulo} variant="default">
      <p className="text-sm text-[var(--muted)]">Responsavel: {recognition.responsavel}</p>
      <p className="mt-1 text-sm text-[var(--muted)]">Data: {recognition.data}</p>
    </Card>
  )
}
