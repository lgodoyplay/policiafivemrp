import { Card } from '@/components/ui/card'
import { Avatar } from '@/components/ui/Avatar'
import type { LeaderProfile } from '@/types/institution'

type LeaderCardProps = {
  leader: LeaderProfile
}

export function LeaderCard({ leader }: LeaderCardProps) {
  return (
    <Card description={leader.description} title={leader.name} variant="default">
      <div className="mb-3 flex items-center gap-3">
        <Avatar alt={leader.name} fallback={leader.name} size="lg" src={leader.photo} status="online" />
        <span className="text-sm font-semibold text-[var(--muted)]">{leader.role}</span>
      </div>
    </Card>
  )
}
