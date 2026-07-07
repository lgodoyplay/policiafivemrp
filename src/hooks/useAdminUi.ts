import { useContext } from 'react'

import { AdminUiContext } from '@/providers/admin-ui-context'

export function useAdminUi() {
  const context = useContext(AdminUiContext)
  if (!context) {
    throw new Error('useAdminUi deve ser utilizado dentro de AdminUiProvider.')
  }
  return context
}
