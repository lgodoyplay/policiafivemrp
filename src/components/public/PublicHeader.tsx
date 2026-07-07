import { useMemo, useState } from 'react'

import { Menu, SunMoon } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Brand } from '@/design-system/components/Brand'
import type { HeaderContent } from '@/types/cms'

type PublicHeaderProps = {
  onToggleTheme: () => void
  content: HeaderContent
}

export function PublicHeader({ onToggleTheme, content }: PublicHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const menuItems = useMemo(
    () => content.menuItems.filter((item) => item.active).sort((a, b) => a.order - b.order),
    [content.menuItems],
  )

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[color-mix(in_oklab,var(--background),transparent_10%)] backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <NavLink aria-label="Ir para pagina inicial" to="/">
          <Brand appName={content.appName} logoUrl={content.logoUrl} />
        </NavLink>

        <nav aria-label="Navegacao principal" className="hidden gap-1 lg:flex">
          {menuItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) =>
                `rounded-[var(--radius-md)] px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? 'bg-[var(--surface-2)] text-[var(--text-strong)]'
                    : 'text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button aria-label="Alternar tema" size="sm" variant="ghost" onClick={onToggleTheme}>
            <SunMoon className="size-4" />
          </Button>
          <Link to={content.loginButton.link}>
            <Button size="sm" variant="outline">
              {content.loginButton.label}
            </Button>
          </Link>
          <Button
            aria-label="Menu"
            className="lg:hidden"
            size="sm"
            variant="secondary"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <Menu className="size-4" />
          </Button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-[var(--border)] px-4 py-3 lg:hidden">
          <nav aria-label="Menu mobile" className="grid gap-2">
            {menuItems.map((item) => (
              <NavLink
                key={item.id}
                className="rounded-[var(--radius-md)] px-3 py-2 text-sm text-[var(--muted)] hover:bg-[var(--surface)]"
                to={item.path}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
