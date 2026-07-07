import { DepartmentBadge } from '@/components/effective/DepartmentBadge'
import { DigitalBadge } from '@/components/effective/DigitalBadge'
import { RankBadge } from '@/components/effective/RankBadge'
import { Avatar } from '@/components/ui/Avatar'
import { Card } from '@/components/ui/card'
import type { Department, Member, Rank, Unit } from '@/types/effective'

type MemberProfileProps = {
  member: Member
  rank?: Rank | null
  department?: Department | null
  unit?: Unit | null
}

export function MemberProfile({ member, rank, department, unit }: MemberProfileProps) {
  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
      <Card className="grid gap-4" variant="dashboard">
        <div className="flex items-center gap-4">
          <Avatar alt={member.nomeCompleto} fallback={member.nomeCompleto} size="lg" src={member.foto} status={member.status === 'ativo' ? 'online' : 'offline'} />
          <div>
            <h1 className="text-2xl font-semibold text-[var(--text-strong)]">{member.nomeCompleto}</h1>
            <p className="text-sm text-[var(--muted)]">{member.matricula}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <RankBadge rank={rank} />
          <DepartmentBadge department={department} />
        </div>
        <div className="grid gap-2 text-sm text-[var(--muted)] md:grid-cols-2">
          <p><strong className="text-[var(--text-strong)]">Unidade:</strong> {unit?.nome ?? 'Nao definida'}</p>
          <p><strong className="text-[var(--text-strong)]">Data de entrada:</strong> {member.dataEntrada}</p>
          <p><strong className="text-[var(--text-strong)]">Status:</strong> {member.status}</p>
          <p><strong className="text-[var(--text-strong)]">Documento interno:</strong> {member.documentoInterno}</p>
        </div>
      </Card>
      <DigitalBadge institutionName="Sistema Inteligente Policial" member={member} rank={rank} />
    </div>
  )
}
