import { useEffect, type PropsWithChildren } from 'react'

import { Toast } from '@/components/ui/Toast'
import { useAdminUi } from '@/hooks/useAdminUi'

export function ToastProvider({ children }: PropsWithChildren) {
  const { toasts, dismissToast } = useAdminUi()

  useEffect(() => {
    if (toasts.length === 0) return

    const timers = toasts.map((toast) => window.setTimeout(() => dismissToast(toast.id), 4000))
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [dismissToast, toasts])

  return (
    <>
      {children}
      <div className="pointer-events-none fixed bottom-4 right-4 z-50 grid gap-3">
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto">
            <Toast description={toast.description} title={toast.title} onClose={() => dismissToast(toast.id)} />
          </div>
        ))}
      </div>
    </>
  )
}
