import { Card } from '@/components/ui/card'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { Vacancy } from '@/types/recruitment'

type VacancyCardProps = {
  vacancy: Vacancy
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('pt-BR')
}

export function VacancyCard({ vacancy }: VacancyCardProps) {
  return (
    <Card description={vacancy.description} title={vacancy.name}>
      <div className="mt-2 flex items-center justify-between text-caption text-[var(--muted)]">
        <span>{formatDate(vacancy.openedAt)} - {formatDate(vacancy.closesAt)}</span>
        <StatusBadge status={vacancy.status === 'aberta' ? 'aprovado' : 'inativo'} />
      </div>
    </Card>
  )
}
