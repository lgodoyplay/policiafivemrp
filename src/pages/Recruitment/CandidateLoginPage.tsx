import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod'

import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { recruitmentService } from '@/services/cms/recruitmentService'

const loginSchema = z.object({
  email: z.string().trim().email('Email invalido'),
  senha: z.string().trim().min(6, 'Senha invalida'),
})

type LoginValues = z.infer<typeof loginSchema>

export function CandidateLoginPage() {
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (values: LoginValues) => {
    setError(null)
    try {
      await recruitmentService.candidateLogin(values.email, values.senha)
      navigate('/candidato/painel')
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : 'Nao foi possivel autenticar o candidato.',
      )
    }
  }

  return (
    <Card className="mx-auto w-full max-w-lg" title="Area do candidato">
      {error ? <Alert message={error} title="Falha no login" variant="danger" /> : null}

      <form className="mt-4 grid gap-4" onSubmit={handleSubmit(onSubmit)}>
        <Input
          error={errors.email?.message}
          label="Email"
          placeholder="seuemail@dominio.com"
          type="email"
          {...register('email')}
        />
        <Input
          error={errors.senha?.message}
          label="Senha"
          placeholder="Digite sua senha"
          type="password"
          {...register('senha')}
        />

        <Button disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Entrando...' : 'Entrar'}
        </Button>
      </form>
    </Card>
  )
}
