import { Select } from '@/components/ui/Select'
import type { NewsCategory } from '@/types/news'

type NewsCategoryFilterProps = {
  categories: NewsCategory[]
  value: string
  onChange: (value: string) => void
}

export function NewsCategoryFilter({ categories, value, onChange }: NewsCategoryFilterProps) {
  return (
    <Select
      label="Categoria"
      options={[
        { label: 'Todas', value: 'all' },
        ...categories.map((item) => ({ label: item.nome, value: item.id })),
      ]}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}
