import type { PropsWithChildren, ReactNode } from 'react'

import { useAdminUi } from '@/hooks/useAdminUi'

type PermissionGateProps = PropsWithChildren<{
  permissionId: string
  fallback?: ReactNode
}>

export function PermissionGate({ permissionId, fallback = null, children }: PermissionGateProps) {
  const { permissions } = useAdminUi()
  const canSee = permissions.some((permission) => permission.id === permissionId)

  if (!canSee) {
    return <>{fallback}</>
  }

  return <>{children}</>
}
