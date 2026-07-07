import { Shield } from 'lucide-react'

export function LoginPage() {
  return (
    <div className="text-center">
      <Shield className="mx-auto mb-3 size-8 text-[var(--primary)]" />
      <h1 className="mb-2 text-xl font-semibold text-[var(--text-strong)]">Acesso Institucional</h1>
      <p className="text-sm text-[var(--muted)]">Autenticacao sera conectada ao Supabase na proxima fase.</p>
    </div>
  )
}
