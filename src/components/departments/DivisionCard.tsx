import { Card } from '@/components/ui/card'
import { ImageContainer } from '@/components/ui/ImageContainer'
import type { Division } from '@/types/department'

type DivisionCardProps = {
  division: Division
}

export function DivisionCard({ division }: DivisionCardProps) {
  return (
    <Card description={division.descricao} title={division.nome} variant="glass">
      <ImageContainer alt={division.nome} className="h-28" src={division.imagem} />
    </Card>
  )
}
