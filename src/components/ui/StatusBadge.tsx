import type { HTMLAttributes } from 'react'

import { cn } from '@/utils/cn'

type StatusType = 'ativo' | 'inativo' | 'pendente' | 'aprovado' | 'negado'

type StatusBadgeProps = HTMLAttributes<HTMLSpanElement> & {
  status: StatusType
}

const styles: Record<StatusType, string> = {
  ativo: 'bg-[color-mix(in_oklab,var(--success),transparent_82%)] text-[var(--success)]',
  inativo: 'bg-[color-mix(in_oklab,var(--muted),transparent_82%)] text-[var(--muted)]',
  pendente: 'bg-[color-mix(in_oklab,var(--warning),transparent_82%)] text-[var(--warning)]',
  aprovado: 'bg-[color-mix(in_oklab,var(--primary),transparent_84%)] text-[var(--primary)]',
  negado: 'bg-[color-mix(in_oklab,var(--danger),transparent_82%)] text-[var(--danger)]',
}

export function StatusBadge({ status, className, children, ...props }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.08em]',
        styles[status],
        className,
      )}
      {...props}
    >
      {children ?? status}
    </span>
  )
}
