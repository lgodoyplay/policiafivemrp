import type { ReactNode } from 'react'

import { cn } from '@/utils/cn'

type AdminPageHeaderProps = {
  titulo: string
  descricao?: string
  acoes?: ReactNode
  className?: string
}

export function AdminPageHeader({ titulo, descricao, acoes, className }: AdminPageHeaderProps) {
  return (
    <header className={cn('flex flex-wrap items-start justify-between gap-4', className)}>
      <div>
        <h1 className="text-2xl font-semibold text-[var(--text-strong)]">{titulo}</h1>
        {descricao ? <p className="mt-1 text-sm text-[var(--muted)]">{descricao}</p> : null}
      </div>
      {acoes ? <div className="flex flex-wrap items-center gap-2">{acoes}</div> : null}
    </header>
  )
}
