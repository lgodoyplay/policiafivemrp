import type { PropsWithChildren } from 'react'

import { cn } from '@/utils/cn'

type TableProps = PropsWithChildren<{
  className?: string
}>

export function Table({ className, children }: TableProps) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] shadow-[var(--shadow-sm)]">
      <table className={cn('w-full border-collapse bg-[var(--surface)] text-left', className)}>
        {children}
      </table>
    </div>
  )
}
