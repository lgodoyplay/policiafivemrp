import { Link } from 'react-router-dom'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { AppIcon } from '@/design-system'
import type { DepartmentItem } from '@/types/cms'

type DepartmentsSectionProps = {
  items: DepartmentItem[]
}

export function DepartmentsSection({ items }: DepartmentsSectionProps) {
  const activeItems = items.filter((item) => item.active).sort((a, b) => a.order - b.order)

  return (
    <section className="grid gap-4">
      <Card
        description="Departamentos em destaque configurados pelo CMS institucional."
        title="Departamentos"
        variant="dashboard"
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {activeItems.map((item) => (
          <Card
            key={item.id}
            actions={<span className="text-caption text-[var(--muted)]">{item.shortName}</span>}
            description={item.description}
            icon={<AppIcon name={item.icon} />}
            title={item.name}
          >
            <img
              alt={item.name}
              className="mt-2 h-28 w-full rounded-[var(--radius-md)] border border-[var(--border)] object-cover"
              loading="lazy"
              src={item.image}
            />
          </Card>
        ))}
      </div>

      <div>
        <Link to="/departamentos">
          <Button variant="secondary">Ver todos os departamentos</Button>
        </Link>
      </div>
    </section>
  )
}
