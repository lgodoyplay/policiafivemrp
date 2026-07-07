import { Link } from 'react-router-dom'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/Badge'
import type { NewsArticle, NewsCategory } from '@/types/news'

type NewsCardProps = {
  item: NewsArticle
  category?: NewsCategory | null
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('pt-BR')
}

export function NewsCard({ item, category }: NewsCardProps) {
  return (
    <Card className="grid gap-3" variant="dashboard">
      <Link to={`/noticias/${item.slug}`}>
        <img
          alt={item.titulo}
          className="h-44 w-full rounded-[var(--radius-md)] border border-[var(--border)] object-cover transition duration-300 hover:scale-[1.01]"
          loading="lazy"
          src={item.imagemCapa}
        />
      </Link>

      <div className="flex items-center justify-between gap-3 text-caption text-[var(--muted)]">
        <Badge>{category?.nome ?? 'Sem categoria'}</Badge>
        <time>{formatDate(item.dataPublicacao)}</time>
      </div>

      <Link className="text-subheading text-[var(--text-strong)] transition hover:text-[var(--accent)]" to={`/noticias/${item.slug}`}>
        {item.titulo}
      </Link>

      <p className="line-clamp-3 text-sm text-[var(--muted)]">{item.resumo}</p>
    </Card>
  )
}
