export type MenuItem = {
  id: string
  nome: string
  icone: string
  rota: string
  ordem: number
  permissao?: string
  ativo: boolean
}

export type DashboardWidget = {
  id: string
  titulo: string
  posicao: number
  tamanho: 'sm' | 'md' | 'lg'
  ativo: boolean
  permissao?: string
}

export type Statistic = {
  id: string
  titulo: string
  valor: string
  variacao: string
  descricao: string
  icone: string
  destaque?: boolean
}

export type Activity = {
  id: string
  titulo: string
  descricao: string
  tipo: 'documento' | 'candidato' | 'investigacao' | 'curso'
  horario: string
  usuario: string
}

export type Notification = {
  id: string
  titulo: string
  descricao: string
  tipo: 'sistema' | 'aprovacao' | 'alerta' | 'atualizacao'
  lida: boolean
  horario: string
}

export type FavoriteShortcut = {
  id: string
  nome: string
  rota: string
  icone: string
}

export type ChartPoint = {
  label: string
  valor: number
}

export type ChartSeries = {
  id: string
  titulo: string
  cor: string
  pontos: ChartPoint[]
}

export type DashboardSettings = {
  visibleStatisticIds: string[]
  favoriteShortcutIds: string[]
  widgets: DashboardWidget[]
}

export type AdminProfileSummary = {
  nome: string
  email: string
  cargo: string
  departamento: string
  foto?: string
}

export type AdminDashboardPayload = {
  institutionName: string
  menuItems: MenuItem[]
  statistics: Statistic[]
  activities: Activity[]
  notifications: Notification[]
  favorites: FavoriteShortcut[]
  charts: ChartSeries[]
  settings: DashboardSettings
}
