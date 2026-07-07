import type { LucideProps } from 'lucide-react'

import { dsIcons, type DsIconName } from '@/design-system/icons/icon-map'

type AppIconProps = LucideProps & {
  name: DsIconName
  sizeToken?: 'sm' | 'md' | 'lg'
}

const iconSize = {
  sm: 16,
  md: 20,
  lg: 24,
} as const

export function AppIcon({ name, sizeToken = 'md', ...props }: AppIconProps) {
  const Icon = dsIcons[name]
  return <Icon size={iconSize[sizeToken]} strokeWidth={1.8} {...props} />
}
