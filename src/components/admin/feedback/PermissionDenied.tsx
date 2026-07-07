import { ShieldAlert } from 'lucide-react'

export function PermissionDenied() {
  return (
    <div className="grid min-h-40 place-items-center rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 text-center">
      <div>
        <ShieldAlert className="mx-auto size-6 text-[var(--danger)]" />
        <h2 className="mt-3 text-lg font-semibold text-[var(--text-strong)]">Acesso visual negado</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">Voce nao possui permissao para visualizar este componente.</p>
      </div>
    </div>
  )
}
