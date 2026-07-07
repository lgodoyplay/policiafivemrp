import { Link } from 'react-router-dom'

import { LogoCompact } from '@/design-system/components/LogoCompact'
import { AppIcon } from '@/design-system/icons/AppIcon'
import type { FooterContent } from '@/types/cms'

type PublicFooterProps = {
  appName: string
  content: FooterContent
}

export function PublicFooter({ appName, content }: PublicFooterProps) {
  const links = content.links.filter((item) => item.active).sort((a, b) => a.order - b.order)
  const socialLinks = content.socialLinks
    .filter((item) => item.active)
    .sort((a, b) => a.order - b.order)

  return (
    <footer className="mt-14 border-t border-[var(--border)] bg-[color-mix(in_oklab,var(--surface),black_10%)]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3 md:px-6">
        <div>
          <LogoCompact appName={appName} logoUrl={content.logoUrl} />
          <p className="mt-3 max-w-xs text-sm text-[var(--muted)]">{content.institutionalText}</p>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.1em] text-[var(--text-strong)]">
            Links
          </h2>
          <ul className="grid gap-2 text-sm text-[var(--muted)]">
            {links.map((item) => (
              <li key={item.id}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.1em] text-[var(--text-strong)]">
            Contato
          </h2>
          <p className="text-sm text-[var(--muted)]">{content.contact}</p>
          <div className="mt-3 flex items-center gap-2">
            {socialLinks.map((item) => (
              <a
                key={item.id}
                aria-label={item.label}
                className="grid size-8 place-items-center rounded-[var(--radius-md)] border border-[var(--border)] text-[var(--muted)] transition hover:text-[var(--text)]"
                href={item.url}
                rel="noreferrer"
                target="_blank"
              >
                <AppIcon name={item.icon} sizeToken="sm" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-[var(--border)] px-4 py-3 text-center text-xs text-[var(--muted)] md:px-6">
        {content.copyright}
      </div>
    </footer>
  )
}
