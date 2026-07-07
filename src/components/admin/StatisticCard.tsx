import { AppIcon } from '@/design-system'
import { Card } from '@/components/ui/card'
import type { Statistic } from '@/types/dashboard'

type StatisticCardProps = {
  statistic: Statistic
}

export function StatisticCard({ statistic }: StatisticCardProps) {
  return (
    <Card
      className="grid gap-3"
      description={statistic.descricao}
      icon={<AppIcon name={statistic.icone as never} />}
      title={statistic.titulo}
      variant={statistic.destaque ? 'statistic' : 'dashboard'}
    >
      <div className="flex items-end justify-between gap-3">
        <strong className="text-3xl font-semibold text-[var(--text-strong)]">{statistic.valor}</strong>
        <span className="text-sm font-medium text-[var(--accent)]">{statistic.variacao}</span>
      </div>
    </Card>
  )
}
