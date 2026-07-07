export type GalleryAlbum = {
  id: string
  titulo: string
  descricao: string
  imagem_capa: string
  categoria_id: string
  data: string
  ordem: number
  ativo: boolean
}

export type GalleryImage = {
  id: string
  album_id: string
  titulo: string
  descricao: string
  url: string
  thumbnail: string
  ordem: number
  destaque: boolean
  ativo: boolean
}

export type GalleryCategory = {
  id: string
  nome: string
  descricao: string
  icone: string
  ativo: boolean
}

export type GallerySettings = {
  heroTitle: string
  heroDescription: string
  pageTitle: string
  pageDescription: string
  socialImage: string
  ctaTitle: string
  ctaDescription: string
  ctaButtonLabel: string
  ctaButtonLink: string
}

export type GalleryListFilters = {
  categoryId?: string
  albumId?: string
  search?: string
  page?: number
  perPage?: number
}

export type GalleryAlbumsResponse = {
  items: GalleryAlbum[]
  total: number
  page: number
  perPage: number
  totalPages: number
}
