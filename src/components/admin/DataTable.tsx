import type { ReactNode } from 'react'

import { WidgetCard } from '@/components/admin/WidgetCard'
import { DataTable as BaseDataTable } from '@/components/ui/DataTable'

type Column<T> = {
  key: keyof T | string
  header: string
  render?: (row: T) => ReactNode
}

type AdminDataTableProps<T extends Record<string, unknown>> = {
  title: string
  description?: string
  columns: Column<T>[]
  rows: T[]
  emptyMessage?: string
}

export function DataTable<T extends Record<string, unknown>>({
  title,
  description,
  columns,
  rows,
  emptyMessage,
}: AdminDataTableProps<T>) {
  return (
    <WidgetCard description={description} title={title}>
      <BaseDataTable columns={columns} emptyMessage={emptyMessage} rows={rows} />
    </WidgetCard>
  )
}
