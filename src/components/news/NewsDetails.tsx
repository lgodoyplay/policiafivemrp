import { Badge } from '@/components/ui/Badge'
import type { NewsArticle, NewsCategory } from '@/types/news'

type NewsDetailsProps = {
  article: NewsArticle
  category?: NewsCategory | null
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('pt-BR')
}

export function NewsDetails({ article, category }: NewsDetailsProps) {
  return (
    <article className="grid gap-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 text-caption text-[var(--muted)]">
        <Badge>{category?.nome ?? 'Sem categoria'}</Badge>
        <time>{formatDate(article.dataPublicacao)}</time>
      </div>

      <h1 className="text-2xl font-semibold text-[var(--text-strong)] md:text-3xl">{article.titulo}</h1>
      <p className="text-sm text-[var(--muted)] md:text-base">{article.resumo}</p>

      <img
        alt={article.titulo}
        className="h-64 w-full rounded-[var(--radius-md)] border border-[var(--border)] object-cover md:h-80"
        src={article.imagemCapa}
      />

      <p className="leading-7 text-[var(--text)]">{article.conteudo}</p>

      <footer className="border-t border-[var(--border)] pt-4 text-sm text-[var(--muted)]">
        Publicado por {article.autor.nome}
      </footer>
    </article>
  )
}
