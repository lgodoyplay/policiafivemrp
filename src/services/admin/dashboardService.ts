import type {
  AdminDashboardPayload,
  DashboardSettings,
  MenuItem,
  Statistic,
  Activity,
  Notification,
  FavoriteShortcut,
  ChartSeries,
} from '@/types/dashboard'

const menuItemsMock: MenuItem[] = [
  { id: 'menu-dashboard', nome: 'Dashboard', icone: 'settings', rota: '/admin/dashboard', ordem: 1, permissao: 'admin.view', ativo: true },
  { id: 'menu-efetivo', nome: 'Efetivo', icone: 'user', rota: '/admin/efetivo', ordem: 2, permissao: 'efetivo.visualizar', ativo: true },
  { id: 'menu-estrutura', nome: 'Estrutura', icone: 'settings', rota: '/admin/estrutura', ordem: 3, permissao: 'efetivo.visualizar', ativo: true },
  { id: 'menu-investigacao', nome: 'Investigacao', icone: 'investigation', rota: '/admin/investigacao', ordem: 4, permissao: 'investigation.view', ativo: true },
  { id: 'menu-academia', nome: 'Academia', icone: 'course', rota: '/admin/academia', ordem: 5, permissao: 'academy.view', ativo: true },
  { id: 'menu-documentos', nome: 'Documentos', icone: 'document', rota: '/admin/documentos', ordem: 6, permissao: 'documents.view', ativo: true },
  { id: 'menu-configuracoes', nome: 'Configuracoes', icone: 'settings', rota: '/admin/configuracoes', ordem: 7, permissao: 'settings.view', ativo: true },
]

const statisticsMock: Statistic[] = [
  { id: 'stat-1', titulo: 'Integrantes ativos', valor: '248', variacao: '+8%', descricao: 'Atualizacao mensal do efetivo operacional.', icone: 'user', destaque: true },
  { id: 'stat-2', titulo: 'Processos em andamento', valor: '34', variacao: '+5%', descricao: 'Processos com acompanhamento interno.', icone: 'investigation' },
  { id: 'stat-3', titulo: 'Cursos disponiveis', valor: '19', variacao: '+2', descricao: 'Trilhas em andamento na academia.', icone: 'course' },
  { id: 'stat-4', titulo: 'Candidatos pendentes', valor: '57', variacao: '-3%', descricao: 'Inscricoes aguardando analise.', icone: 'user' },
  { id: 'stat-5', titulo: 'Documentos recentes', valor: '126', variacao: '+14%', descricao: 'Registros publicados nos ultimos 7 dias.', icone: 'document' },
]

const activitiesMock: Activity[] = [
  { id: 'act-1', titulo: 'Documento criado', descricao: 'Manual de protocolo operacional publicado.', tipo: 'documento', horario: '08:15', usuario: 'Equipe administrativa' },
  { id: 'act-2', titulo: 'Novo candidato inscrito', descricao: 'Inscricao recebida para processo seletivo atual.', tipo: 'candidato', horario: '09:10', usuario: 'Portal de recrutamento' },
  { id: 'act-3', titulo: 'Investigacao atualizada', descricao: 'Registro interno recebeu novo andamento.', tipo: 'investigacao', horario: '10:05', usuario: 'Supervisor operacional' },
  { id: 'act-4', titulo: 'Curso concluido', descricao: 'Turma de capacitacao tecnica finalizada.', tipo: 'curso', horario: '11:40', usuario: 'Academia institucional' },
]

const notificationsMock: Notification[] = [
  { id: 'not-1', titulo: 'Atualizacao do sistema', descricao: 'Novos widgets administrativos estao disponiveis.', tipo: 'sistema', lida: false, horario: 'Agora' },
  { id: 'not-2', titulo: 'Aprovacao pendente', descricao: 'Existem candidatos aguardando validacao final.', tipo: 'aprovacao', lida: false, horario: '15 min' },
  { id: 'not-3', titulo: 'Alerta operacional', descricao: 'Uma investigacao exige revisao prioritaria.', tipo: 'alerta', lida: true, horario: '1 h' },
  { id: 'not-4', titulo: 'Atualizacao institucional', descricao: 'Novas configuracoes de layout foram sincronizadas.', tipo: 'atualizacao', lida: true, horario: 'Ontem' },
]

const favoritesMock: FavoriteShortcut[] = [
  { id: 'fav-1', nome: 'Investigacao', rota: '/admin/investigacao', icone: 'investigation' },
  { id: 'fav-2', nome: 'Efetivo', rota: '/admin/efetivo', icone: 'user' },
  { id: 'fav-3', nome: 'Documentos', rota: '/admin/documentos', icone: 'document' },
]

const chartsMock: ChartSeries[] = [
  {
    id: 'chart-1',
    titulo: 'Crescimento de integrantes',
    cor: '#b88a44',
    pontos: [
      { label: 'Jan', valor: 180 },
      { label: 'Fev', valor: 194 },
      { label: 'Mar', valor: 205 },
      { label: 'Abr', valor: 219 },
      { label: 'Mai', valor: 232 },
      { label: 'Jun', valor: 248 },
    ],
  },
  {
    id: 'chart-2',
    titulo: 'Processos e atividades',
    cor: '#46627f',
    pontos: [
      { label: 'Jan', valor: 14 },
      { label: 'Fev', valor: 18 },
      { label: 'Mar', valor: 17 },
      { label: 'Abr', valor: 26 },
      { label: 'Mai', valor: 29 },
      { label: 'Jun', valor: 34 },
    ],
  },
]

const settingsMock: DashboardSettings = {
  visibleStatisticIds: statisticsMock.map((item) => item.id),
  favoriteShortcutIds: favoritesMock.map((item) => item.id),
  widgets: [
    { id: 'widget-statistics', titulo: 'Indicadores', posicao: 1, tamanho: 'lg', ativo: true, permissao: 'admin.view' },
    { id: 'widget-analytics', titulo: 'Analytics', posicao: 2, tamanho: 'lg', ativo: true, permissao: 'admin.view' },
    { id: 'widget-activities', titulo: 'Atividades recentes', posicao: 3, tamanho: 'md', ativo: true, permissao: 'admin.view' },
    { id: 'widget-notifications', titulo: 'Notificacoes', posicao: 4, tamanho: 'md', ativo: true, permissao: 'admin.view' },
    { id: 'widget-favorites', titulo: 'Atalhos favoritos', posicao: 5, tamanho: 'md', ativo: true, permissao: 'admin.view' },
  ],
}

export const dashboardService = {
  async getDashboardConfig(): Promise<AdminDashboardPayload> {
    return Promise.resolve({
      institutionName: 'Sistema Inteligente Policial',
      menuItems: [...menuItemsMock].sort((a, b) => a.ordem - b.ordem),
      statistics: statisticsMock,
      activities: activitiesMock,
      notifications: notificationsMock,
      favorites: favoritesMock,
      charts: chartsMock,
      settings: settingsMock,
    })
  },

  async getMenuItems() {
    return Promise.resolve(menuItemsMock.filter((item) => item.ativo).sort((a, b) => a.ordem - b.ordem))
  },

  async getDashboardSettings() {
    return Promise.resolve(settingsMock)
  },
}
