import type { ReactNode } from 'react'

import { cn } from '@/utils/cn'

type BadgeTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral'

type StatusBadgeProps = {
  texto: string
  cor?: BadgeTone
  icone?: ReactNode
}

const toneMap: Record<BadgeTone, string> = {
  success: 'bg-[color-mix(in_oklab,var(--success),transparent_82%)] text-[var(--success)]',
  warning: 'bg-[color-mix(in_oklab,var(--warning),transparent_82%)] text-[var(--warning)]',
  danger: 'bg-[color-mix(in_oklab,var(--danger),transparent_82%)] text-[var(--danger)]',
  info: 'bg-[color-mix(in_oklab,var(--primary),transparent_84%)] text-[var(--primary)]',
  neutral: 'bg-[var(--surface-2)] text-[var(--text)]',
}

export function StatusBadge({ texto, cor = 'neutral', icone }: StatusBadgeProps) {
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold', toneMap[cor])}>
      {icone}
      {texto}
    </span>
  )
}
