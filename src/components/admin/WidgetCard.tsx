import type { PropsWithChildren, ReactNode } from 'react'

import { Card } from '@/components/ui/card'

type WidgetCardProps = PropsWithChildren<{
  title: string
  description?: string
  actions?: ReactNode
  className?: string
}>

export function WidgetCard({ title, description, actions, className, children }: WidgetCardProps) {
  return (
    <Card actions={actions} className={className} description={description} title={title} variant="dashboard">
      {children}
    </Card>
  )
}
