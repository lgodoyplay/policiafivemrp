import { NavLink } from 'react-router-dom'

import { AppIcon } from '@/design-system'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'
import type { MenuItem } from '@/types/dashboard'

type SidebarProps = {
  items: MenuItem[]
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({ items, isOpen, onClose }: SidebarProps) {
  return (
    <>
      <div
        className={cn('fixed inset-0 z-30 bg-black/40 md:hidden', isOpen ? 'block' : 'hidden')}
        role="presentation"
        onClick={onClose}
      />
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 w-72 border-r border-[var(--border)] bg-[var(--surface)] p-4 transition-transform md:static md:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="mb-6 flex items-center justify-between gap-2">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">DynamicSidebar</p>
            <h2 className="text-lg font-semibold text-[var(--text-strong)]">Modulos</h2>
          </div>
          <Button className="md:hidden" size="sm" variant="ghost" onClick={onClose}>
            Fechar
          </Button>
        </div>

        <nav className="grid gap-2">
          {items.map((item) => (
            <NavLink
              key={item.id}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2 text-sm transition',
                  isActive
                    ? 'bg-[color-mix(in_oklab,var(--primary),transparent_86%)] text-[var(--text-strong)]'
                    : 'text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--text-strong)]',
                )
              }
              to={item.rota}
            >
              <AppIcon name={item.icone as never} sizeToken="sm" />
              <span>{item.nome}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  )
}
