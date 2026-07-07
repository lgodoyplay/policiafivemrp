import { Logo } from '@/design-system/components/Logo'

type LogoCompactProps = {
  appName?: string
  logoUrl?: string
}

export function LogoCompact({ appName, logoUrl }: LogoCompactProps) {
  return <Logo appName={appName} logoUrl={logoUrl} withText={false} />
}
