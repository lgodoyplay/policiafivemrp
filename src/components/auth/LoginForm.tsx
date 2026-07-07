import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { z } from 'zod'

import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PasswordInput } from '@/components/auth/PasswordInput'
import { SocialAuthButton } from '@/components/auth/SocialAuthButton'
import { FUTURE_ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'

const loginSchema = z.object({
  email: z.string().trim().email('Informe um email valido.'),
  senha: z.string().trim().min(1, 'A senha e obrigatoria.'),
})

type LoginFormValues = z.infer<typeof loginSchema>

type LocationState = {
  from?: string
}

export function LoginForm() {
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (values: LoginFormValues) => {
    setError(null)
    const response = await login(values.email, values.senha)

    if (!response.success) {
      setError(response.error ?? 'Usuario ou senha invalidos.')
      return
    }

    const state = location.state as LocationState | null
    navigate(state?.from ?? FUTURE_ROUTES.admin, { replace: true })
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      {error ? <Alert message={error} title="Falha no acesso" variant="danger" /> : null}

      <Input
        error={errors.email?.message}
        label="Email"
        placeholder="seuemail@instituicao.gov"
        type="email"
        {...register('email')}
      />

      <PasswordInput
        error={errors.senha?.message}
        label="Senha"
        placeholder="Digite sua senha"
        {...register('senha')}
      />

      <Button disabled={isSubmitting} type="submit">
        {isSubmitting ? 'Validando acesso...' : 'Entrar'}
      </Button>

      <Link className="text-sm text-[var(--accent)] hover:underline" to={FUTURE_ROUTES.recuperarSenha}>
        Esqueci minha senha
      </Link>

      <SocialAuthButton providerLabel="SSO Institucional" />
    </form>
  )
}
