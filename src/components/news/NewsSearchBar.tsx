import { Input } from '@/components/ui/input'

type NewsSearchBarProps = {
  value: string
  onChange: (value: string) => void
}

export function NewsSearchBar({ value, onChange }: NewsSearchBarProps) {
  return (
    <Input
      label="Pesquisar noticias"
      placeholder="Busque por titulo, resumo ou categoria"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}
