import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { PUBLIC_ROUTES } from '@/constants/routes'

export function NotFoundPage() {
  return (
    <section className="grid min-h-[55vh] place-items-center text-center">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">Erro 404</p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--text-strong)]">Pagina nao encontrada</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">A rota solicitada nao existe no sistema.</p>
        <Link to={PUBLIC_ROUTES.home}>
          <Button className="mt-5">Voltar para inicio</Button>
        </Link>
      </div>
    </section>
  )
}
