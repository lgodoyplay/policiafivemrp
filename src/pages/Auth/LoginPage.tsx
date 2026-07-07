import { useEffect } from 'react'

import { AuthCard, LoginForm } from '@/components/auth'
import { applySeo } from '@/utils/seo'

export function LoginPage() {
  useEffect(() => {
    applySeo({
      title: 'Login | Sistema Inteligente Policial',
      description: 'Entre com suas credenciais para acessar a plataforma institucional.',
      keywords: ['login', 'autenticacao', 'acesso institucional'],
      socialImage:
        'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    })
  }, [])

  return (
    <AuthCard
      description="Entre com suas credenciais para acessar a plataforma institucional."
      title="Acesso ao Sistema"
    >
      <LoginForm />
    </AuthCard>
  )
}
