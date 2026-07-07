import type { ReactNode } from 'react'

import { Card } from '@/components/ui/card'

type AdminCardProps = {
  titulo: string
  descricao?: string
  icone?: ReactNode
  acao?: ReactNode
  children?: ReactNode
}

export function AdminCard({ titulo, descricao, icone, acao, children }: AdminCardProps) {
  return (
    <Card actions={acao} description={descricao} icon={icone} title={titulo} variant="dashboard">
      {children}
    </Card>
  )
}
