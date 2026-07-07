import { newsArticlesMock, newsCategoriesMock, newsPortalConfigMock } from '@/data/news/data'
import type { NewsItem } from '@/types/cms'
import type { NewsArticle, NewsCategory, NewsListFilters, NewsListResponse } from '@/types/news'

function normalize(value: string) {
  return value.toLowerCase().trim()
}

function applyFilters(items: NewsArticle[], filters: NewsListFilters) {
  const search = normalize(filters.search ?? '')
  const categoryId = (filters.categoryId ?? '').trim()

  const byStatus = items.filter((item) => item.status === 'publicado')
  const byCategory = byStatus.filter((item) => (!categoryId ? true : item.categoriaId === categoryId))

  return byCategory.filter((item) => {
    if (!search) return true

    const category = newsCategoriesMock.find((cat) => cat.id === item.categoriaId)
    return (
      normalize(item.titulo).includes(search) ||
      normalize(item.conteudo).includes(search) ||
      normalize(item.resumo).includes(search) ||
      normalize(category?.nome ?? '').includes(search)
    )
  })
}

function sortItems(items: NewsArticle[], sort: NewsListFilters['sort']) {
  return [...items].sort((a, b) => {
    if (sort === 'antigas') {
      return new Date(a.dataPublicacao).getTime() - new Date(b.dataPublicacao).getTime()
    }
    return new Date(b.dataPublicacao).getTime() - new Date(a.dataPublicacao).getTime()
  })
}

export const newsService = {
  async getPortalConfig() {
    return Promise.resolve(newsPortalConfigMock)
  },

  async getCategories(): Promise<NewsCategory[]> {
    return Promise.resolve(newsCategoriesMock.filter((item) => item.ativo))
  },

  async listNews(filters: NewsListFilters = {}): Promise<NewsListResponse> {
    const page = filters.page ?? 1
    const perPage = filters.perPage ?? 6
    const sort = filters.sort ?? 'recentes'

    const filtered = applyFilters(newsArticlesMock, filters)
    const sorted = sortItems(filtered, sort)
    const total = sorted.length
    const totalPages = Math.max(1, Math.ceil(total / perPage))
    const start = (page - 1) * perPage
    const end = start + perPage

    return Promise.resolve({
      items: sorted.slice(start, end),
      total,
      page,
      perPage,
      totalPages,
    })
  },

  async getFeaturedNews(limit = 3) {
    const featured = sortItems(
      newsArticlesMock.filter((item) => item.status === 'publicado' && item.destaque),
      'recentes',
    )

    return Promise.resolve(featured.slice(0, limit))
  },

  async getNewsBySlug(slug: string) {
    const article = newsArticlesMock.find((item) => item.slug === slug && item.status === 'publicado')
    if (!article) return Promise.resolve(null)

    const category = newsCategoriesMock.find((item) => item.id === article.categoriaId) ?? null
    return Promise.resolve({ article, category })
  },

  async getRelatedNews(slug: string, categoryId: string, limit = 3) {
    const related = sortItems(
      newsArticlesMock.filter(
        (item) =>
          item.slug !== slug && item.status === 'publicado' && item.categoriaId === categoryId,
      ),
      'recentes',
    )

    return Promise.resolve(related.slice(0, limit))
  },

  async getStorageSchema() {
    return Promise.resolve({
      bucket: 'news',
      files: ['imagem_capa', 'imagens_internas', 'miniaturas'],
      readyForSupabaseStorage: true,
    })
  },

  async getLatestNews() {
    const list = await this.listNews({ page: 1, perPage: 3, sort: 'recentes' })
    const categories = await this.getCategories()

    const mapped = list.items.map<NewsItem>((item, index) => ({
      id: item.id,
      title: item.titulo,
      image: item.imagemCapa,
      category: categories.find((cat) => cat.id === item.categoriaId)?.nome ?? 'Sem categoria',
      summary: item.resumo,
      date: item.dataPublicacao,
      slug: item.slug,
      order: index + 1,
      active: true,
    }))

    return Promise.resolve(mapped)
  },
}
