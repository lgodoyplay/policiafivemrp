import type { NewsArticle, NewsCategory } from '@/types/news'

import { NewsCard } from '@/components/news/NewsCard'

type NewsGridProps = {
  items: NewsArticle[]
  categories: NewsCategory[]
}

export function NewsGrid({ items, categories }: NewsGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <NewsCard
          key={item.id}
          category={categories.find((category) => category.id === item.categoriaId)}
          item={item}
        />
      ))}
    </div>
  )
}
