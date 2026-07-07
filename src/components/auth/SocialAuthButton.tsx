import { Shield } from 'lucide-react'

import { Button } from '@/components/ui/button'

type SocialAuthButtonProps = {
  providerLabel: string
}

export function SocialAuthButton({ providerLabel }: SocialAuthButtonProps) {
  return (
    <Button className="w-full" disabled leftIcon={<Shield className="size-4" />} variant="outline">
      {providerLabel} (em breve)
    </Button>
  )
}
