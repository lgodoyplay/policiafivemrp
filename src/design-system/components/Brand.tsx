import { Logo } from '@/design-system/components/Logo'

type BrandProps = {
  appName?: string
  logoUrl?: string
}

export function Brand({ appName, logoUrl }: BrandProps) {
  return (
    <div className="inline-flex items-center gap-3">
      <Logo appName={appName} logoUrl={logoUrl} />
    </div>
  )
}
