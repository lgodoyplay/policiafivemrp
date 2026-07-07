import type { ComponentProps } from 'react'

import { Select } from '@/components/ui/Select'

type DropdownProps = ComponentProps<typeof Select>

export function Dropdown(props: DropdownProps) {
  return <Select {...props} />
}
