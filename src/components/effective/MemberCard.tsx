import { Link } from 'react-router-dom'

import { DepartmentBadge } from '@/components/effective/DepartmentBadge'
import { RankBadge } from '@/components/effective/RankBadge'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { FUTURE_ROUTES } from '@/constants/routes'
import type { Department, Member, Rank } from '@/types/effective'

type MemberCardProps = {
  member: Member
  rank?: Rank | null
  department?: Department | null
}

export function MemberCard({ member, rank, department }: MemberCardProps) {
  return (
    <Card className="grid gap-4" variant="dashboard">
      <div className="flex items-center gap-3">
        <Avatar alt={member.nomeCompleto} fallback={member.nomeCompleto} size="lg" src={member.foto} status={member.status === 'ativo' ? 'online' : 'offline'} />
        <div>
          <h3 className="text-subheading text-[var(--text-strong)]">{member.nomeCompleto}</h3>
          <p className="text-sm text-[var(--muted)]">{member.matricula}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <RankBadge rank={rank} />
        <DepartmentBadge department={department} />
      </div>
      <div className="grid gap-1 text-sm text-[var(--muted)]">
        <span>{member.email}</span>
        <span>{member.telefone}</span>
      </div>
      <div>
        <Link to={`${FUTURE_ROUTES.adminEffective}/${member.id}`}>
          <Button size="sm" variant="outline">Visualizar perfil</Button>
        </Link>
      </div>
    </Card>
  )
}
