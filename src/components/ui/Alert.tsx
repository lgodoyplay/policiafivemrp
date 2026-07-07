import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react'

import { cn } from '@/utils/cn'

type AlertVariant = 'info' | 'success' | 'warning' | 'danger'

type AlertProps = {
  variant?: AlertVariant
  title: string
  message: string
  className?: string
}

const iconByVariant = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: XCircle,
} as const

const styleByVariant = {
  info: 'border-[var(--primary)]/30 bg-[color-mix(in_oklab,var(--primary),transparent_90%)] text-[var(--text)]',
  success:
    'border-[var(--success)]/35 bg-[color-mix(in_oklab,var(--success),transparent_88%)] text-[var(--text)]',
  warning:
    'border-[var(--warning)]/35 bg-[color-mix(in_oklab,var(--warning),transparent_88%)] text-[var(--text)]',
  danger:
    'border-[var(--danger)]/35 bg-[color-mix(in_oklab,var(--danger),transparent_88%)] text-[var(--text)]',
} as const

export function Alert({ variant = 'info', title, message, className }: AlertProps) {
  const Icon = iconByVariant[variant]

  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-[var(--radius-md)] border p-4 text-sm',
        styleByVariant[variant],
        className,
      )}
      role="alert"
    >
      <Icon className="mt-0.5 size-4" />
      <div>
        <p className="font-semibold text-[var(--text-strong)]">{title}</p>
        <p className="mt-1 text-[var(--muted)]">{message}</p>
      </div>
    </div>
  )
}
