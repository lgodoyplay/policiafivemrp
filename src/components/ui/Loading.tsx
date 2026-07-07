import { LoaderCircle } from 'lucide-react'

import { cn } from '@/utils/cn'

type LoadingProps = {
  className?: string
  label?: string
}

export function Loading({ className, label = 'Carregando...' }: LoadingProps) {
  return (
    <div className={cn('flex items-center gap-2 text-sm text-[var(--muted)]', className)}>
      <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}
