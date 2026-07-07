import type { PropsWithChildren } from 'react'

import { Card } from '@/components/ui/card'

type AuthCardProps = PropsWithChildren<{
  title: string
  description: string
}>

export function AuthCard({ title, description, children }: AuthCardProps) {
  return (
    <Card className="w-full max-w-md" variant="glass">
      <h1 className="text-2xl font-semibold text-[var(--text-strong)]">{title}</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">{description}</p>
      <div className="mt-5">{children}</div>
    </Card>
  )
}
