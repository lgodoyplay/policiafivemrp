import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/card'
import { ImageContainer } from '@/components/ui/ImageContainer'
import type { Unit } from '@/types/department'

type UnitCardProps = {
  unit: Unit
}

export function UnitCard({ unit }: UnitCardProps) {
  return (
    <Card description={unit.descricao} title={unit.nome} variant="default">
      <ImageContainer alt={unit.nome} className="h-24" src={unit.imagem} />
      <Badge className="mt-3" variant="default">
        Unidade
      </Badge>
    </Card>
  )
}
