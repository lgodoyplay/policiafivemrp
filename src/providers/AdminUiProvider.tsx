import { useMemo, useState, type PropsWithChildren } from 'react'

import { useLocalStorage } from '@/hooks/useLocalStorage'
import { useAuth } from '@/hooks/useAuth'
import { AdminUiContext, type AdminPreferences, type AdminToast, type AdminUiContextValue } from '@/providers/admin-ui-context'
import type { Permission } from '@/types/admin'

const ADMIN_PREFERENCES_KEY = 'sip.admin.preferences'

const defaultPreferences: AdminPreferences = {
  compactTables: false,
  preferredPageSize: 10,
}

export function AdminUiProvider({ children }: PropsWithChildren) {
  const { user } = useAuth()
  const [preferences, setPreferences] = useLocalStorage<AdminPreferences>(ADMIN_PREFERENCES_KEY, defaultPreferences)
  const [toasts, setToasts] = useState<AdminToast[]>([])

  const permissions = useMemo<Permission[]>(
    () =>
      user?.permissions.map((permission) => ({
        id: permission.id,
        nome: permission.nome,
        descricao: permission.descricao,
      })) ?? [],
    [user?.permissions],
  )

  const value = useMemo<AdminUiContextValue>(
    () => ({
      permissions,
      preferences,
      toasts,
      setPreferences,
      pushToast: (toast) => {
        const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
        setToasts((current) => [...current, { ...toast, id }])
      },
      dismissToast: (id) => {
        setToasts((current) => current.filter((toast) => toast.id !== id))
      },
    }),
    [permissions, preferences, setPreferences, toasts],
  )

  return <AdminUiContext.Provider value={value}>{children}</AdminUiContext.Provider>
}
