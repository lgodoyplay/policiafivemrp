import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { AdminPageHeader, AdminSection } from '@/components/admin'
import { MemberForm } from '@/components/effective'
import { Button } from '@/components/ui/button'
import { FUTURE_ROUTES } from '@/constants/routes'
import { useAdminUi } from '@/hooks/useAdminUi'
import { memberService } from '@/services/effective/memberService'
import { applyAdminSeo } from '@/utils/adminSeo'

export function EffectiveCreatePage() {
  const [matriculaPreview, setMatriculaPreview] = useState('')
  const { pushToast } = useAdminUi()
  const navigate = useNavigate()

  useEffect(() => {
    applyAdminSeo('Cadastrar integrante | Sistema Inteligente Policial')
    void memberService.generateEnrollmentNumber().then(setMatriculaPreview)
  }, [])

  return (
    <div className="grid gap-6">
      <AdminPageHeader
        acoes={
          <Link to={FUTURE_ROUTES.adminEffective}>
            <Button variant="outline">Voltar para efetivo</Button>
          </Link>
        }
        descricao={`Matricula automatica preparada: ${matriculaPreview || 'carregando...'}`}
        titulo="Cadastrar integrante"
      />

      <AdminSection descricao="Campos adicionais podem ser definidos dinamicamente pelo administrador." titulo="Formulario funcional">
        <MemberForm
          onSubmit={async (values) => {
            await memberService.createMember(values)
            pushToast({ type: 'success', title: 'Integrante preparado para cadastro', description: 'Fluxo mock concluido com sucesso.' })
            navigate(FUTURE_ROUTES.adminEffective)
          }}
        />
      </AdminSection>
    </div>
  )
}
