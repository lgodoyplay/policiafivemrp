import type { HTMLAttributes, ReactNode } from 'react'

import { cn } from '@/utils/cn'

type CardVariant = 'default' | 'glass' | 'dashboard' | 'statistic'

type CardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: CardVariant
  title?: string
  description?: string
  icon?: ReactNode
  actions?: ReactNode
}

const cardVariants: Record<CardVariant, string> = {
  default: 'bg-[var(--surface)]',
  glass: 'bg-[color-mix(in_oklab,var(--surface),transparent_30%)] backdrop-blur',
  dashboard: 'bg-[linear-gradient(145deg,var(--surface),var(--surface-2))]',
  statistic: 'bg-[linear-gradient(145deg,var(--surface),color-mix(in_oklab,var(--primary),transparent_82%))]',
}

export function Card({
  className,
  variant = 'default',
  title,
  description,
  icon,
  actions,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-lg)] border border-[var(--border)] p-5 shadow-[var(--shadow-sm)]',
        cardVariants[variant],
        className,
      )}
      {...props}
    >
      {(title || description || icon || actions) && (
        <header className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            {icon ? <span className="mt-0.5 text-[var(--primary)]">{icon}</span> : null}
            <div>
              {title ? <h3 className="text-subheading text-[var(--text-strong)]">{title}</h3> : null}
              {description ? <p className="mt-1 text-sm text-[var(--muted)]">{description}</p> : null}
            </div>
          </div>
          {actions ? <div>{actions}</div> : null}
        </header>
      )}
      {children}
    </div>
  )
}
