type SectionHeaderProps = {
  title: string
  subtitle?: string
}

export function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <header className="mb-4 grid gap-1">
      <h2 className="text-heading font-bold text-[var(--text-strong)]">{title}</h2>
      {subtitle ? <p className="text-sm text-[var(--muted)] md:text-base">{subtitle}</p> : null}
    </header>
  )
}
