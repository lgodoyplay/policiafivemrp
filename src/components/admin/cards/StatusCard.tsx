import { CheckCircle2, Clock3, ShieldAlert, ShieldCheck } from 'lucide-react'

import { Card } from '@/components/ui/card'

type StatusCardState = 'ativo' | 'pendente' | 'bloqueado' | 'finalizado'

type StatusCardProps = {
  status: StatusCardState
  titulo: string
  descricao: string
}

const statusMap = {
  ativo: {
    icon: ShieldCheck,
    className: 'text-[var(--success)]',
  },
  pendente: {
    icon: Clock3,
    className: 'text-[var(--warning)]',
  },
  bloqueado: {
    icon: ShieldAlert,
    className: 'text-[var(--danger)]',
  },
  finalizado: {
    icon: CheckCircle2,
    className: 'text-[var(--primary)]',
  },
} as const

export function StatusCard({ status, titulo, descricao }: StatusCardProps) {
  const Icon = statusMap[status].icon

  return (
    <Card
      description={descricao}
      icon={<Icon className={statusMap[status].className} />}
      title={titulo}
      variant="default"
    >
      <p className="text-sm font-medium uppercase tracking-[0.08em] text-[var(--muted)]">{status}</p>
    </Card>
  )
}
