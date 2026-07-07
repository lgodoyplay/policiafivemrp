import { Copy, Eye, Pencil, Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/button'

type DataTableActionsProps = {
  onView?: () => void
  onEdit?: () => void
  onDelete?: () => void
  onDuplicate?: () => void
}

export function DataTableActions({ onView, onEdit, onDelete, onDuplicate }: DataTableActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-1">
      {onView ? (
        <Button aria-label="Visualizar registro" size="sm" type="button" variant="ghost" onClick={onView}>
          <Eye className="size-4" />
        </Button>
      ) : null}
      {onEdit ? (
        <Button aria-label="Editar registro" size="sm" type="button" variant="ghost" onClick={onEdit}>
          <Pencil className="size-4" />
        </Button>
      ) : null}
      {onDuplicate ? (
        <Button aria-label="Duplicar registro" size="sm" type="button" variant="ghost" onClick={onDuplicate}>
          <Copy className="size-4" />
        </Button>
      ) : null}
      {onDelete ? (
        <Button aria-label="Excluir registro" size="sm" type="button" variant="ghost" onClick={onDelete}>
          <Trash2 className="size-4" />
        </Button>
      ) : null}
    </div>
  )
}
