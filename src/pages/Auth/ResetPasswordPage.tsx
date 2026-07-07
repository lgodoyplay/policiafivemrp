import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'

import { AuthCard, PasswordInput } from '@/components/auth'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/button'
import { FUTURE_ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'
import { applySeo } from '@/utils/seo'

const schema = z
  .object({
    novaSenha: z.string().trim().min(8, 'A nova senha deve ter no minimo 8 caracteres.'),
    confirmarSenha: z.string().trim().min(8, 'Confirme a nova senha.'),
  })
  .refine((data) => data.novaSenha === data.confirmarSenha, {
    path: ['confirmarSenha'],
    message: 'As senhas nao conferem.',
  })

type ResetPasswordValues = z.infer<typeof schema>

export function ResetPasswordPage() {
  const { updatePassword } = useAuth()
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(schema),
  })

  useEffect(() => {
    applySeo({
      title: 'Nova Senha | Sistema Inteligente Policial',
      description: 'Defina uma nova senha para sua conta institucional.',
      keywords: ['nova senha', 'autenticacao', 'seguranca'],
      socialImage:
        'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    })
  }, [])

  const onSubmit = async (values: ResetPasswordValues) => {
    setFeedback(null)

    const response = await updatePassword(values.novaSenha)
    if (!response.success) {
      setFeedback({
        type: 'error',
        message: response.error ?? 'Nao foi possivel atualizar a senha.',
      })
      return
    }

    setFeedback({
      type: 'success',
      message: 'Senha atualizada com sucesso. Realize login novamente.',
    })
  }

  return (
    <AuthCard description="Crie uma nova senha para concluir a recuperacao de acesso." title="Nova Senha">
      {feedback ? (
        <Alert
          message={feedback.message}
          title={feedback.type === 'success' ? 'Senha atualizada' : 'Falha ao atualizar'}
          variant={feedback.type === 'success' ? 'success' : 'danger'}
        />
      ) : null}

      <form className="mt-4 grid gap-4" onSubmit={handleSubmit(onSubmit)}>
        <PasswordInput
          error={errors.novaSenha?.message}
          label="Nova senha"
          placeholder="Digite a nova senha"
          {...register('novaSenha')}
        />

        <PasswordInput
          error={errors.confirmarSenha?.message}
          label="Confirmar nova senha"
          placeholder="Repita a nova senha"
          {...register('confirmarSenha')}
        />

        <Button disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Atualizando...' : 'Salvar nova senha'}
        </Button>
      </form>

      <Link className="mt-4 inline-block text-sm text-[var(--accent)] hover:underline" to={FUTURE_ROUTES.login}>
        Voltar para login
      </Link>
    </AuthCard>
  )
}
