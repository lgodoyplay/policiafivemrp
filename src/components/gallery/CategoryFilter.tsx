import { Select } from '@/components/ui/Select'
import type { GalleryCategory } from '@/types/gallery'

type CategoryFilterProps = {
  categories: GalleryCategory[]
  value: string
  onChange: (value: string) => void
}

export function CategoryFilter({ categories, value, onChange }: CategoryFilterProps) {
  return (
    <Select
      label="Categoria"
      options={[
        { label: 'Todas', value: 'all' },
        ...categories.map((category) => ({ label: category.nome, value: category.id })),
      ]}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}
