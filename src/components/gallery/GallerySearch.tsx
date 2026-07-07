import { Input } from '@/components/ui/input'

type GallerySearchProps = {
  value: string
  onChange: (value: string) => void
  label?: string
}

export function GallerySearch({ value, onChange, label = 'Pesquisa' }: GallerySearchProps) {
  return (
    <Input
      label={label}
      placeholder="Buscar por titulo e descricao"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}
