import { Link } from 'react-router-dom'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type { NewsItem } from '@/types/cms'

type NewsSectionProps = {
  items: NewsItem[]
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('pt-BR')
}

export function NewsSection({ items }: NewsSectionProps) {
  const activeItems = items.filter((item) => item.active).sort((a, b) => a.order - b.order)

  return (
    <section className="grid gap-4">
      <Card title="Ultimas Noticias" variant="dashboard" />

      <div className="grid gap-4 md:grid-cols-3">
        {activeItems.map((item) => (
          <Card key={item.id} description={item.summary} title={item.title}>
            <img
              alt={item.title}
              className="mb-3 h-36 w-full rounded-[var(--radius-md)] border border-[var(--border)] object-cover"
              loading="lazy"
              src={item.image}
            />
            <div className="flex items-center justify-between text-caption text-[var(--muted)]">
              <span>{item.category}</span>
              <time>{formatDate(item.date)}</time>
            </div>
          </Card>
        ))}
      </div>

      <div>
        <Link to="/noticias">
          <Button variant="secondary">Acessar central de noticias</Button>
        </Link>
      </div>
    </section>
  )
}
