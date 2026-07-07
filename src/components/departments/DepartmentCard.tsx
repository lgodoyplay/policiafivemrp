import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ImageContainer } from '@/components/ui/ImageContainer'
import { AppIcon } from '@/design-system'
import type { Department } from '@/types/department'

type DepartmentCardProps = {
  department: Department
}

export function DepartmentCard({ department }: DepartmentCardProps) {
  return (
    <motion.div whileHover={{ y: -3 }}>
      <Card
        actions={<span className="text-caption text-[var(--muted)]">{department.sigla}</span>}
        description={department.descricao}
        icon={<AppIcon name={department.icone} />}
        title={department.nome}
      >
        <ImageContainer alt={department.nome} className="mb-3 h-40" src={department.imagem} />
        <Link to={`/departamentos/${department.slug}`}>
          <Button className="w-full" variant="secondary">
            Conhecer departamento
          </Button>
        </Link>
      </Card>
    </motion.div>
  )
}
