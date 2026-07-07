import { Button } from '@/components/ui/button'
import { AdminModal } from '@/components/admin/dialogs/AdminModal'

type ConfirmDialogProps = {
  isOpen: boolean
  title?: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog({
  isOpen,
  title = 'Confirmar acao',
  description,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <AdminModal
      actions={
        <>
          <Button type="button" variant="ghost" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button type="button" variant="danger" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </>
      }
      description={description}
      isOpen={isOpen}
      title={title}
      onClose={onCancel}
    >
      <p className="text-sm text-[var(--muted)]">Deseja realmente excluir este registro?</p>
    </AdminModal>
  )
}
