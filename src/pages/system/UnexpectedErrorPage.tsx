import { Button } from '@/components/ui/button'

export function UnexpectedErrorPage() {
  return (
    <section className="grid min-h-[55vh] place-items-center text-center">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">Falha inesperada</p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--text-strong)]">Algo saiu do controle</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">Tente recarregar a pagina em alguns instantes.</p>
        <Button className="mt-5" onClick={() => window.location.reload()}>
          Recarregar
        </Button>
      </div>
    </section>
  )
}
