import { Avatar } from '@/components/ui/Avatar'
import { Card } from '@/components/ui/card'
import type { Member, Rank } from '@/types/effective'

type DigitalBadgeProps = {
  member: Member
  rank?: Rank | null
  institutionName: string
}

export function DigitalBadge({ member, rank, institutionName }: DigitalBadgeProps) {
  return (
    <Card className="grid gap-4" variant="glass">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">Carteira funcional digital</p>
          <h3 className="text-subheading text-[var(--text-strong)]">{institutionName}</h3>
        </div>
        <div className="rounded-[var(--radius-md)] border border-dashed border-[var(--border)] px-3 py-2 text-xs text-[var(--muted)]">
          QR Code preparado
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Avatar alt={member.nomeCompleto} fallback={member.nomeCompleto} size="lg" src={member.foto} status={member.status === 'ativo' ? 'online' : 'offline'} />
        <div>
          <p className="font-semibold text-[var(--text-strong)]">{member.nomeCompleto}</p>
          <p className="text-sm text-[var(--muted)]">{member.matricula}</p>
          <p className="text-sm text-[var(--muted)]">{rank?.nome ?? 'Cargo nao definido'}</p>
        </div>
      </div>
    </Card>
  )
}
