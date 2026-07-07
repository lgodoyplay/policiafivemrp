import { QueryClientProvider } from '@tanstack/react-query'
import type { PropsWithChildren } from 'react'

import { GlobalLoading } from '@/components/common/GlobalLoading'
import { queryClient } from '@/app/queryClient'
import { ToastProvider } from '@/components/admin/feedback/ToastProvider'
import { AuthProvider } from '@/providers/AuthProvider'
import { AdminUiProvider } from '@/providers/AdminUiProvider'
import { ThemeProvider } from '@/providers/ThemeProvider'

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <AdminUiProvider>
          <ThemeProvider>
            <ToastProvider>
              {children}
              <GlobalLoading />
            </ToastProvider>
          </ThemeProvider>
        </AdminUiProvider>
      </AuthProvider>
    </QueryClientProvider>
  )
}
