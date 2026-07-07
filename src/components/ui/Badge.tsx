import type { HTMLAttributes } from 'react'

import { cn } from '@/utils/cn'

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger'

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant
}

const variants: Record<BadgeVariant, string> = {
  default: 'bg-[var(--surface-2)] text-[var(--text)]',
  success: 'bg-[color-mix(in_oklab,var(--success),transparent_82%)] text-[var(--success)]',
  warning: 'bg-[color-mix(in_oklab,var(--warning),transparent_82%)] text-[var(--warning)]',
  danger: 'bg-[color-mix(in_oklab,var(--danger),transparent_82%)] text-[var(--danger)]',
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium',
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}
