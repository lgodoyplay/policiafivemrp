import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/Select'
import type { FilterOption } from '@/types/admin'

type FilterBuilderProps = {
  filters: FilterOption[]
  values: Record<string, string>
  onChange: (id: string, value: string) => void
}

export function FilterBuilder({ filters, values, onChange }: FilterBuilderProps) {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {filters.map((filter) => {
        if (filter.tipo === 'select' || filter.tipo === 'status') {
          return (
            <Select
              key={filter.id}
              label={filter.label}
              options={filter.options ?? []}
              value={values[filter.id] ?? ''}
              onChange={(event) => onChange(filter.id, event.target.value)}
            />
          )
        }

        return (
          <Input
            key={filter.id}
            label={filter.label}
            placeholder={filter.placeholder}
            type={filter.tipo === 'date' ? 'date' : 'text'}
            value={values[filter.id] ?? ''}
            onChange={(event) => onChange(filter.id, event.target.value)}
          />
        )
      })}
    </div>
  )
}
