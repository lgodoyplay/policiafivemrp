import type { PropsWithChildren, ReactNode } from 'react'

import { Modal } from '@/components/ui/Modal'

type AdminModalProps = PropsWithChildren<{
  title: string
  description?: string
  isOpen: boolean
  onClose: () => void
  actions?: ReactNode
}>

export function AdminModal({ title, description, isOpen, onClose, actions, children }: AdminModalProps) {
  return (
    <Modal actions={actions} description={description} isOpen={isOpen} title={title} onClose={onClose}>
      {children}
    </Modal>
  )
}
