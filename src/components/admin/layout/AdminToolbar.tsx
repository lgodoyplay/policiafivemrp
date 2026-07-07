import type { ReactNode } from 'react'

import { SearchBar } from '@/components/admin/SearchBar'
import { Select } from '@/components/ui/Select'

type SortOption = {
  label: string
  value: string
}

type AdminToolbarProps = {
  search: string
  onSearchChange: (value: string) => void
  filters?: ReactNode
  buttons?: ReactNode
  sortValue?: string
  sortOptions?: SortOption[]
  onSortChange?: (value: string) => void
}

export function AdminToolbar({
  search,
  onSearchChange,
  filters,
  buttons,
  sortValue,
  sortOptions,
  onSortChange,
}: AdminToolbarProps) {
  return (
    <div className="grid gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4 lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:items-center">
      <SearchBar value={search} onChange={onSearchChange} />
      {filters ? <div className="flex flex-wrap items-center gap-2">{filters}</div> : <div />}
      <div className="flex flex-wrap items-center gap-2 justify-self-end">
        {sortOptions && sortValue && onSortChange ? (
          <div className="min-w-44">
            <Select
              label="Ordenacao"
              options={sortOptions}
              value={sortValue}
              onChange={(event) => onSortChange(event.target.value)}
            />
          </div>
        ) : null}
        {buttons}
      </div>
    </div>
  )
}
