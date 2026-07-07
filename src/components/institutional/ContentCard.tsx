import type { PropsWithChildren, ReactNode } from 'react'

import { Card } from '@/components/ui/card'

type ContentCardProps = PropsWithChildren<{
  title: string
  description?: string
  icon?: ReactNode
}>

export function ContentCard({ title, description, icon, children }: ContentCardProps) {
  return (
    <Card description={description} icon={icon} title={title} variant="glass">
      {children}
    </Card>
  )
}
