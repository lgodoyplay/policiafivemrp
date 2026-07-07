import { AdminTimeline } from '@/components/admin'
import type { MemberHistory } from '@/types/effective'

type HistoryTimelineProps = {
  entries: MemberHistory[]
}

export function HistoryTimeline({ entries }: HistoryTimelineProps) {
  return (
    <AdminTimeline
      items={entries.map((entry) => ({
        id: entry.id,
        titulo: entry.titulo,
        descricao: entry.descricao,
        data: entry.data,
      }))}
    />
  )
}
