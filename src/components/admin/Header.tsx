import { Bell, Menu, Moon, Sun } from 'lucide-react'

import { SearchBar } from '@/components/admin/SearchBar'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/hooks/useTheme'
import type { AdminProfileSummary } from '@/types/dashboard'

type AdminHeaderProps = {
  institutionName: string
  profile: AdminProfileSummary | null
  search: string
  onSearchChange: (value: string) => void
  onOpenSidebar: () => void
}

export function AdminHeader({ institutionName, profile, search, onSearchChange, onOpenSidebar }: AdminHeaderProps) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-30 grid gap-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[color-mix(in_oklab,var(--surface),transparent_20%)] p-4 backdrop-blur md:grid-cols-[auto_1fr_auto] md:items-center">
      <div className="flex items-center gap-3">
        <Button className="md:hidden" size="sm" variant="ghost" onClick={onOpenSidebar}>
          <Menu className="size-4" />
        </Button>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">Painel administrativo</p>
          <h1 className="text-lg font-semibold text-[var(--text-strong)]">{institutionName}</h1>
        </div>
      </div>

      <SearchBar value={search} onChange={onSearchChange} />

      <div className="flex items-center justify-end gap-2">
        <Button aria-label="Notificacoes" size="sm" variant="ghost">
          <Bell className="size-4" />
        </Button>
        <Button aria-label="Alternar tema" size="sm" variant="ghost" onClick={toggleTheme}>
          {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </Button>
        <div className="hidden sm:block">
          <Avatar alt={profile?.nome ?? 'Usuario'} fallback={profile?.nome ?? 'SI'} size="sm" src={profile?.foto} status="online" />
        </div>
      </div>
    </header>
  )
}
