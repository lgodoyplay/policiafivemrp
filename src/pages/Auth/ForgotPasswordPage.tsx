import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'

import { AuthCard } from '@/components/auth'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FUTURE_ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'
import { applySeo } from '@/utils/seo'

const schema = z.object({
  email: z.string().trim().email('Informe um email valido.'),
})

type ForgotPasswordValues = z.infer<typeof schema>

export function ForgotPasswordPage() {
  const { sendPasswordRecovery } = useAuth()
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(schema),
  })

  useEffect(() => {
    applySeo({
      title: 'Recuperar Senha | Sistema Inteligente Policial',
      description: 'Solicite a recuperacao de senha para voltar a acessar a plataforma.',
      keywords: ['recuperar senha', 'autenticacao'],
      socialImage:
        'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    })
  }, [])

  const onSubmit = async (values: ForgotPasswordValues) => {
    setFeedback(null)
    const response = await sendPasswordRecovery(values.email)

    if (!response.success) {
      setFeedback({
        type: 'error',
        message: response.error ?? 'Nao foi possivel enviar a recuperacao de senha.',
      })
      return
    }

    setFeedback({
      type: 'success',
      message: 'Enviamos as instrucoes para redefinicao de senha ao email informado.',
    })
  }

  return (
    <AuthCard description="Informe seu email para receber o link de recuperacao." title="Recuperar Senha">
      {feedback ? (
        <Alert
          message={feedback.message}
          title={feedback.type === 'success' ? 'Solicitacao enviada' : 'Falha na solicitacao'}
          variant={feedback.type === 'success' ? 'success' : 'danger'}
        />
      ) : null}

      <form className="mt-4 grid gap-4" onSubmit={handleSubmit(onSubmit)}>
        <Input
          error={errors.email?.message}
          label="Email"
          placeholder="seuemail@instituicao.gov"
          type="email"
          {...register('email')}
        />

        <Button disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Enviando...' : 'Enviar recuperacao'}
        </Button>
      </form>

      <Link className="mt-4 inline-block text-sm text-[var(--accent)] hover:underline" to={FUTURE_ROUTES.login}>
        Voltar para login
      </Link>
    </AuthCard>
  )
}
