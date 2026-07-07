import { Card } from '@/components/ui/card'
import type { Warning } from '@/types/effective'

type WarningCardProps = {
  warning: Warning
}

export function WarningCard({ warning }: WarningCardProps) {
  return (
    <Card description={warning.descricao} title={warning.tipo} variant="default">
      <p className="text-sm text-[var(--muted)]">Responsavel: {warning.responsavel}</p>
      <p className="mt-1 text-sm text-[var(--muted)]">Data: {warning.data}</p>
      <p className="mt-1 text-sm text-[var(--muted)]">Anexos: {warning.anexos.length}</p>
    </Card>
  )
}
