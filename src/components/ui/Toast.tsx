import { X } from 'lucide-react'

import { Button } from '@/components/ui/button'

type ToastProps = {
  title: string
  description?: string
  onClose?: () => void
}

export function Toast({ title, description, onClose }: ToastProps) {
  return (
    <div className="w-full max-w-sm rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow-md)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-[var(--text-strong)]">{title}</p>
          {description ? <p className="mt-1 text-sm text-[var(--muted)]">{description}</p> : null}
        </div>
        {onClose ? (
          <Button aria-label="Fechar notificacao" size="sm" variant="ghost" onClick={onClose}>
            <X className="size-4" />
          </Button>
        ) : null}
      </div>
    </div>
  )
}
