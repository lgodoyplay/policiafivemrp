import { AppIcon } from '@/design-system'
import { StatusBadge } from '@/components/admin'
import type { Rank } from '@/types/effective'

type RankBadgeProps = {
  rank?: Rank | null
}

export function RankBadge({ rank }: RankBadgeProps) {
  if (!rank) return <StatusBadge cor="neutral" texto="Cargo nao definido" />

  return <StatusBadge cor="info" icone={<AppIcon name="security" sizeToken="sm" />} texto={rank.nome} />
}
