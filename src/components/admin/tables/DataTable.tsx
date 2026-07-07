import { useMemo, useState } from 'react'
import { ArrowDownAZ, ArrowUpAZ } from 'lucide-react'

import { DataTableActions } from '@/components/admin/tables/DataTableActions'
import { Checkbox } from '@/components/ui/Checkbox'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/Select'
import { Table } from '@/components/ui/Table'
import { useAdminUi } from '@/hooks/useAdminUi'
import type { TableColumn } from '@/types/admin'
import { cn } from '@/utils/cn'

type DataTableProps<T extends Record<string, unknown>> = {
  columns: TableColumn<T>[]
  rows: T[]
  getRowId: (row: T) => string
  filters?: React.ReactNode
  emptyMessage?: string
  actions?: (row: T) => {
    onView?: () => void
    onEdit?: () => void
    onDelete?: () => void
    onDuplicate?: () => void
  }
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  rows,
  getRowId,
  filters,
  emptyMessage = 'Nenhum registro encontrado.',
  actions,
}: DataTableProps<T>) {
  const { preferences } = useAdminUi()
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(String(preferences.preferredPageSize))
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const filteredRows = useMemo(() => {
    const normalizedSearch = search.toLowerCase().trim()
    if (!normalizedSearch) return rows

    return rows.filter((row) =>
      JSON.stringify(row).toLowerCase().includes(normalizedSearch),
    )
  }, [rows, search])

  const sortedRows = useMemo(() => {
    if (!sortKey) return filteredRows

    return [...filteredRows].sort((left, right) => {
      const leftValue = String(left[sortKey as keyof T] ?? '')
      const rightValue = String(right[sortKey as keyof T] ?? '')
      const result = leftValue.localeCompare(rightValue, 'pt-BR', { numeric: true })
      return sortDirection === 'asc' ? result : -result
    })
  }, [filteredRows, sortDirection, sortKey])

  const currentPageSize = Number(pageSize)
  const totalPages = Math.max(1, Math.ceil(sortedRows.length / currentPageSize))
  const paginatedRows = sortedRows.slice((page - 1) * currentPageSize, page * currentPageSize)

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDirection((current) => (current === 'asc' ? 'desc' : 'asc'))
      return
    }

    setSortKey(key)
    setSortDirection('asc')
  }

  const toggleSelection = (id: string) => {
    setSelectedIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))
  }

  const toggleAll = () => {
    if (selectedIds.length === paginatedRows.length) {
      setSelectedIds([])
      return
    }

    setSelectedIds(paginatedRows.map((row) => getRowId(row)))
  }

  return (
    <div className="grid gap-4">
      <div className="grid gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4 lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:items-end">
        <Input
          label="Pesquisa"
          placeholder="Pesquise nos registros"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value)
            setPage(1)
          }}
        />
        <div>{filters}</div>
        <Select
          label="Itens por pagina"
          options={[
            { label: '5', value: '5' },
            { label: '10', value: '10' },
            { label: '20', value: '20' },
          ]}
          value={pageSize}
          onChange={(event) => {
            setPageSize(event.target.value)
            setPage(1)
          }}
        />
      </div>

      <Table>
        <thead className="bg-[var(--surface-2)] text-caption uppercase text-[var(--muted)]">
          <tr>
            <th className="px-4 py-3">
              <Checkbox checked={paginatedRows.length > 0 && selectedIds.length === paginatedRows.length} label="" onChange={toggleAll} />
            </th>
            {columns.map((column) => (
              <th key={String(column.key)} className={cn('px-4 py-3 font-semibold', column.className)}>
                <button
                  className="inline-flex items-center gap-2"
                  disabled={!column.sortable}
                  type="button"
                  onClick={() => toggleSort(String(column.key))}
                >
                  <span>{column.header}</span>
                  {column.sortable ? (
                    sortKey === column.key ? (
                      sortDirection === 'asc' ? <ArrowUpAZ className="size-4" /> : <ArrowDownAZ className="size-4" />
                    ) : (
                      <ArrowUpAZ className="size-4 opacity-40" />
                    )
                  ) : null}
                </button>
              </th>
            ))}
            {actions ? <th className="px-4 py-3 font-semibold">Acoes</th> : null}
          </tr>
        </thead>
        <tbody>
          {paginatedRows.length === 0 ? (
            <tr>
              <td className="px-4 py-8 text-sm text-[var(--muted)]" colSpan={columns.length + 2}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            paginatedRows.map((row) => {
              const rowId = getRowId(row)
              return (
                <tr key={rowId} className="border-t border-[var(--border)]">
                  <td className="px-4 py-3 align-top">
                    <Checkbox checked={selectedIds.includes(rowId)} label="" onChange={() => toggleSelection(rowId)} />
                  </td>
                  {columns.map((column) => (
                    <td key={String(column.key)} className={cn('px-4 py-3 text-sm text-[var(--text)] align-top', column.className)}>
                      {column.render ? column.render(row) : String(row[column.key as keyof T] ?? '-')}
                    </td>
                  ))}
                  {actions ? (
                    <td className="px-4 py-3 align-top">
                      <DataTableActions {...actions(row)} />
                    </td>
                  ) : null}
                </tr>
              )
            })
          )}
        </tbody>
      </Table>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[var(--muted)]">
        <span>{selectedIds.length} selecionado(s)</span>
        <div className="flex items-center gap-2">
          <Button disabled={page <= 1} size="sm" type="button" variant="outline" onClick={() => setPage((current) => current - 1)}>
            Anterior
          </Button>
          <span>
            Pagina {page} de {totalPages}
          </span>
          <Button disabled={page >= totalPages} size="sm" type="button" variant="outline" onClick={() => setPage((current) => current + 1)}>
            Proxima
          </Button>
        </div>
      </div>
    </div>
  )
}
