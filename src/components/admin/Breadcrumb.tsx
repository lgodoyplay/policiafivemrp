import { ChevronRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

import { FUTURE_ROUTES } from '@/constants/routes'

const labelMap: Record<string, string> = {
  admin: 'Admin',
  dashboard: 'Dashboard',
  perfil: 'Meu perfil',
  configuracoes: 'Configuracoes',
}

export function Breadcrumb() {
  const location = useLocation()
  const segments = location.pathname.split('/').filter(Boolean)

  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-[var(--muted)]">
      <Link className="hover:text-[var(--text-strong)]" to={FUTURE_ROUTES.admin}>
        Admin
      </Link>
      {segments.slice(1).map((segment, index) => {
        const href = `/${segments.slice(0, index + 2).join('/')}`
        const isLast = index === segments.slice(1).length - 1
        return (
          <span key={href} className="inline-flex items-center gap-2">
            <ChevronRight className="size-4" />
            {isLast ? (
              <span className="text-[var(--text-strong)]">{labelMap[segment] ?? segment}</span>
            ) : (
              <Link className="hover:text-[var(--text-strong)]" to={href}>
                {labelMap[segment] ?? segment}
              </Link>
            )}
          </span>
        )
      })}
    </nav>
  )
}
