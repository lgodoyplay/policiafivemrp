import { useState } from 'react'
import { Link } from 'react-router-dom'

import { EmptyState } from '@/components/common/EmptyState'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Modal } from '@/components/ui/Modal'

type DepartmentCTAProps = {
  title: string
  description: string
}

export function DepartmentCTA({ title, description }: DepartmentCTAProps) {
  const [open, setOpen] = useState(false)

  return (
    <Card description={description} title={title} variant="dashboard">
      <div className="flex flex-wrap gap-2">
        <Link to="/recrutamento">
          <Button>Conheca nossas oportunidades</Button>
        </Link>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Espaco da equipe
        </Button>
      </div>

      <Modal
        actions={<Button onClick={() => setOpen(false)}>Entendi</Button>}
        description="A listagem de integrantes sera conectada ao CMS administrativo futuramente."
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Equipe em preparacao"
      >
        <EmptyState
          description="Nenhum integrante publico foi disponibilizado para este departamento ainda."
          title="Equipe indisponivel"
        />
      </Modal>
    </Card>
  )
}
