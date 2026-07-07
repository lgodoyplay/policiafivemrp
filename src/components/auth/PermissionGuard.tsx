import type { PropsWithChildren, ReactNode } from 'react'

import { useAuth } from '@/hooks/useAuth'

type PermissionGuardProps = PropsWithChildren<{
  required: string[]
  fallback?: ReactNode
}>

export function PermissionGuard({ required, fallback = null, children }: PermissionGuardProps) {
  const { user } = useAuth()

  const granted = required.every((permissionId) =>
    user?.permissions.some((permission) => permission.id === permissionId),
  )

  if (!granted) {
    return <>{fallback}</>
  }

  return <>{children}</>
}
