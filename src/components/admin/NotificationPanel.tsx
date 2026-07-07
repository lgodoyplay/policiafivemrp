import { Badge } from '@/components/ui/Badge'
import { WidgetCard } from '@/components/admin/WidgetCard'
import type { Notification } from '@/types/dashboard'

type NotificationPanelProps = {
  items: Notification[]
}

const variantMap = {
  sistema: 'default',
  aprovacao: 'success',
  alerta: 'danger',
  atualizacao: 'warning',
} as const

export function NotificationPanel({ items }: NotificationPanelProps) {
  return (
    <WidgetCard description="Preparado para integracao futura com Supabase Realtime." title="NotificationCenter">
      <div className="grid gap-3">
        {items.map((item) => (
          <article key={item.id} className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-2)] p-3">
            <div className="flex items-center justify-between gap-2">
              <strong className="text-sm text-[var(--text-strong)]">{item.titulo}</strong>
              <Badge variant={variantMap[item.tipo]}>{item.tipo}</Badge>
            </div>
            <p className="mt-2 text-sm text-[var(--muted)]">{item.descricao}</p>
            <span className="mt-2 inline-block text-caption text-[var(--muted)]">{item.horario}</span>
          </article>
        ))}
      </div>
    </WidgetCard>
  )
}
