import { useEffect } from 'react'

import { Outlet } from 'react-router-dom'

import { PublicFooter } from '@/components/public/PublicFooter'
import { PublicHeader } from '@/components/public/PublicHeader'
import { ErrorState } from '@/components/common/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { usePublicLayoutCmsData } from '@/hooks/useHomeCmsData'
import { useTheme } from '@/hooks/useTheme'

export function PublicLayout() {
  const { toggleTheme } = useTheme()
  const { data, isLoading, isError, refetch } = usePublicLayoutCmsData()

  useEffect(() => {
    if (!data?.visualSettings) return

    const { primaryColor, accentColor } = data.visualSettings

    if (primaryColor) {
      document.documentElement.style.setProperty('--primary', primaryColor)
    }
    if (accentColor) {
      document.documentElement.style.setProperty('--accent', accentColor)
      document.documentElement.style.setProperty(
        '--accent-soft',
        `color-mix(in oklab, ${accentColor}, transparent 80%)`,
      )
    }
  }, [data?.visualSettings])

  if (isLoading) {
    return (
      <div className="mx-auto grid min-h-screen w-full max-w-7xl gap-4 px-4 py-6 md:px-6">
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-96 w-full" />
        <Skeleton className="h-40 w-full" />
      </div>
    )
  }

  if (isError || !data) {
    return <ErrorState message="Falha ao carregar configuracoes publicas." onRetry={refetch} />
  }

  return (
    <div className="relative min-h-screen bg-[var(--background)] text-[var(--text)]">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_10%,var(--accent-soft),transparent_36%),radial-gradient(circle_at_10%_20%,rgba(160,174,192,0.15),transparent_35%)]" />

      <PublicHeader content={data.header} onToggleTheme={toggleTheme} />

      <main className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6">
        <Outlet />
      </main>

      <PublicFooter appName={data.header.appName} content={data.footer} />
    </div>
  )
}
