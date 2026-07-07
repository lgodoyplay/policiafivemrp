import { LoaderCircle } from 'lucide-react'

export function LoadingState({ title = 'Carregando dados...' }: { title?: string }) {
  return (
    <div className="grid min-h-40 place-items-center rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 text-center">
      <div>
        <LoaderCircle className="mx-auto size-5 animate-spin text-[var(--accent)]" />
        <p className="mt-3 text-sm text-[var(--muted)]">{title}</p>
      </div>
    </div>
  )
}
