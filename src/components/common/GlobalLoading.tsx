import { useIsFetching } from '@tanstack/react-query'

import { Loading } from '@/components/ui/Loading'

export function GlobalLoading() {
  const isFetching = useIsFetching()

  if (!isFetching) return null

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-50 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 shadow-lg">
      <Loading label="Sincronizando dados" />
    </div>
  )
}
