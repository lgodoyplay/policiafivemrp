export const PUBLIC_ROUTES = {
  home: '/',
  institucional: '/institucional',
  departamentos: '/departamentos',
  departamentoDetalhe: '/departamentos/:slug',
  recrutamento: '/recrutamento',
  recrutamentoInscricao: '/recrutamento/inscricao',
  candidatoLogin: '/candidato/login',
  candidatoPainel: '/candidato/painel',
  noticias: '/noticias',
  noticiaDetalhe: '/noticias/:slug',
  galeria: '/galeria',
  galeriaAlbum: '/galeria/:album',
} as const

export const FUTURE_ROUTES = {
  login: '/login',
  recuperarSenha: '/recuperar-senha',
  novaSenha: '/nova-senha',
  admin: '/admin',
  adminDashboard: '/admin/dashboard',
  adminEffective: '/admin/efetivo',
  adminEffectiveCreate: '/admin/efetivo/cadastrar',
  adminEffectiveDetails: '/admin/efetivo/:id',
  adminStructure: '/admin/estrutura',
  adminProfile: '/admin/perfil',
  adminSettings: '/admin/configuracoes',
} as const
