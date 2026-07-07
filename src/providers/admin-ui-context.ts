import { createContext } from 'react'

import type { Permission } from '@/types/admin'

export type AdminToast = {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  description?: string
}

export type AdminPreferences = {
  compactTables: boolean
  preferredPageSize: number
}

export type AdminUiContextValue = {
  permissions: Permission[]
  preferences: AdminPreferences
  toasts: AdminToast[]
  setPreferences: (preferences: AdminPreferences) => void
  pushToast: (toast: Omit<AdminToast, 'id'>) => void
  dismissToast: (id: string) => void
}

export const AdminUiContext = createContext<AdminUiContextValue | null>(null)
