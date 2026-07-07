import { Link } from 'react-router-dom'

import type { BreadcrumbItem } from '@/types/institution'

type BreadcrumbProps = {
  items: BreadcrumbItem[]
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-caption text-[var(--muted)]">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
              {item.path && !isLast ? (
                <Link className="hover:text-[var(--text)]" to={item.path}>
                  {item.label}
                </Link>
              ) : (
                <span className="text-[var(--text)]">{item.label}</span>
              )}
              {!isLast ? <span>/</span> : null}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
