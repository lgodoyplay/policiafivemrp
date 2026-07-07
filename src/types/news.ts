export type NewsStatus = 'rascunho' | 'em_revisao' | 'publicado' | 'arquivado'

export type NewsAuthor = {
  id: string
  nome: string
  cargo?: string
  avatar?: string
}

export type NewsImage = {
  cover: string
  thumbnail?: string
  gallery?: string[]
}

export type NewsSEO = {
  title: string
  description: string
  keywords: string[]
  socialImage: string
  slug: string
}

export type NewsCategory = {
  id: string
  nome: string
  descricao: string
  imagem?: string
  ativo: boolean
}

export type NewsArticle = {
  id: string
  titulo: string
  slug: string
  resumo: string
  conteudo: string
  imagemCapa: string
  categoriaId: string
  autor: NewsAuthor
  dataPublicacao: string
  status: NewsStatus
  destaque: boolean
  createdAt: string
  seo: NewsSEO
}

export type NewsPortalConfig = {
  heroTitle: string
  heroDescription: string
  featuredTitle: string
  pageTitle: string
  pageDescription: string
  socialImage: string
}

export type NewsListFilters = {
  categoryId?: string
  search?: string
  page?: number
  perPage?: number
  sort?: 'recentes' | 'antigas'
}

export type NewsListResponse = {
  items: NewsArticle[]
  total: number
  page: number
  perPage: number
  totalPages: number
}
