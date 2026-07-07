import { AdminTimeline } from '@/components/admin/timeline/AdminTimeline'
import type { AuditEntry } from '@/types/admin'

type AuditLogComponentProps = {
  entries: AuditEntry[]
}

export function AuditLogComponent({ entries }: AuditLogComponentProps) {
  return (
    <AdminTimeline
      items={entries.map((entry) => ({
        id: entry.id,
        titulo: `${entry.usuario} - ${entry.acao}`,
        descricao: entry.descricao,
        data: entry.data,
      }))}
    />
  )
}
