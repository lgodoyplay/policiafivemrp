import { Link, useNavigate } from 'react-router-dom'

import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { FUTURE_ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'
import type { AdminProfileSummary } from '@/types/dashboard'

type UserMenuProps = {
  profile: AdminProfileSummary | null
}

export function UserMenu({ profile }: UserMenuProps) {
  const navigate = useNavigate()
  const { logout } = useAuth()

  const handleLogout = async () => {
    await logout()
    navigate(FUTURE_ROUTES.login, { replace: true })
  }

  return (
    <Card className="grid gap-3 p-4" variant="glass">
      <div className="flex items-center gap-3">
        <Avatar alt={profile?.nome ?? 'Usuario'} fallback={profile?.nome ?? 'SI'} size="md" src={profile?.foto} status="online" />
        <div>
          <p className="font-semibold text-[var(--text-strong)]">{profile?.nome ?? 'Usuario autenticado'}</p>
          <p className="text-sm text-[var(--muted)]">{profile?.cargo ?? 'Perfil institucional'}</p>
        </div>
      </div>

      <div className="grid gap-2 text-sm">
        <Link className="text-[var(--text)] hover:text-[var(--accent)]" to={FUTURE_ROUTES.adminProfile}>
          Meu perfil
        </Link>
        <Link className="text-[var(--text)] hover:text-[var(--accent)]" to={FUTURE_ROUTES.adminSettings}>
          Configuracoes
        </Link>
        <Link className="text-[var(--text)] hover:text-[var(--accent)]" to={FUTURE_ROUTES.novaSenha}>
          Alterar senha
        </Link>
      </div>

      <Button size="sm" variant="outline" onClick={handleLogout}>
        Sair
      </Button>
    </Card>
  )
}
