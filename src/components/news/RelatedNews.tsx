import { Link } from 'react-router-dom'

import { Card } from '@/components/ui/card'
import type { NewsArticle } from '@/types/news'

type RelatedNewsProps = {
  items: NewsArticle[]
}

export function RelatedNews({ items }: RelatedNewsProps) {
  if (items.length === 0) return null

  return (
    <section className="grid gap-3">
      <h2 className="text-subheading text-[var(--text-strong)]">Noticias relacionadas</h2>

      <div className="grid gap-3 md:grid-cols-3">
        {items.map((item) => (
          <Card key={item.id} className="grid gap-2" variant="default">
            <img
              alt={item.titulo}
              className="h-28 w-full rounded-[var(--radius-md)] border border-[var(--border)] object-cover"
              loading="lazy"
              src={item.imagemCapa}
            />
            <Link className="text-sm font-semibold text-[var(--text-strong)] hover:text-[var(--accent)]" to={`/noticias/${item.slug}`}>
              {item.titulo}
            </Link>
          </Card>
        ))}
      </div>
    </section>
  )
}
