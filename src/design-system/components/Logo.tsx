import { AppIcon } from '@/design-system/icons/AppIcon'

type LogoProps = {
  withText?: boolean
  appName?: string
  logoUrl?: string
}

export function Logo({ withText = true, appName = 'Sistema Inteligente Policial', logoUrl }: LogoProps) {
  const [firstLine, ...rest] = appName.split(' ')

  return (
    <div className="inline-flex items-center gap-3">
      {logoUrl ? (
        <img
          alt={appName}
          className="size-11 rounded-[var(--radius-lg)] border border-[var(--border)] object-cover shadow-[var(--shadow-md)]"
          src={logoUrl}
        />
      ) : (
        <span className="relative grid size-11 place-items-center overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[linear-gradient(140deg,var(--primary),color-mix(in_oklab,var(--primary),black_35%))] text-white shadow-[var(--shadow-md)]">
          <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.3),transparent_35%)]" />
          <AppIcon name="security" sizeToken="md" aria-hidden="true" />
        </span>
      )}
      {withText ? (
        <span className="leading-tight">
          <strong className="block text-sm uppercase tracking-[0.15em] text-[var(--text-strong)] md:text-base">
            {firstLine}
          </strong>
          <span className="block text-[var(--text-small)] text-[var(--muted)]">{rest.join(' ')}</span>
        </span>
      ) : null}
    </div>
  )
}
