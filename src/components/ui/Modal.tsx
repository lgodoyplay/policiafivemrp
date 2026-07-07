import type { PropsWithChildren, ReactNode } from 'react'

import { X } from 'lucide-react'

import { Button } from '@/components/ui/button'

type ModalProps = PropsWithChildren<{
  title: string
  isOpen: boolean
  onClose: () => void
  actions?: ReactNode
  description?: string
}>

export function Modal({ title, isOpen, onClose, description, actions, children }: ModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[var(--color-overlay)] p-4">
      <div className="w-full max-w-lg rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-lg)]">
        <header className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-subheading font-semibold text-[var(--text-strong)]">{title}</h2>
            {description ? <p className="mt-1 text-sm text-[var(--muted)]">{description}</p> : null}
          </div>
          <Button aria-label="Fechar modal" size="sm" variant="ghost" onClick={onClose}>
            <X className="size-4" />
          </Button>
        </header>
        <div>{children}</div>
        {actions ? <footer className="mt-5 flex flex-wrap justify-end gap-2">{actions}</footer> : null}
      </div>
    </div>
  )
}
