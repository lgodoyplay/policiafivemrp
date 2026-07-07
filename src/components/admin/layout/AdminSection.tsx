import type { PropsWithChildren, ReactNode } from 'react'

import { Card } from '@/components/ui/card'

type AdminSectionProps = PropsWithChildren<{
  titulo: string
  descricao?: string
  acoes?: ReactNode
}>

export function AdminSection({ titulo, descricao, acoes, children }: AdminSectionProps) {
  return (
    <Card actions={acoes} description={descricao} title={titulo} variant="dashboard">
      {children}
    </Card>
  )
}
