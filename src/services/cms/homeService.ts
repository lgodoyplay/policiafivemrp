import type {
  FinalCtaContent,
  HeroContent,
  HomeCmsPayload,
  PublicLayoutCmsPayload,
  RecruitmentContent,
  SeoContent,
  StatisticItem,
} from '@/types/cms'

const heroMock: HeroContent = {
  id: 'hero',
  title: 'Sistema Inteligente Policial',
  subtitle: 'Plataforma Institucional',
  description: 'Tecnologia e inteligencia para uma nova geracao de gestao institucional.',
  backgroundImage:
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=80',
  primaryButton: { label: 'Conhecer Instituicao', link: '/institucional' },
  secondaryButton: { label: 'Ver Departamentos', link: '/departamentos' },
  active: true,
  order: 1,
}

const statisticsMock: StatisticItem[] = [
  {
    id: 'stat-1',
    title: 'Integrantes Ativos',
    value: '500+',
    icon: 'user',
    order: 1,
    active: true,
  },
  {
    id: 'stat-2',
    title: 'Processos Monitorados',
    value: '120+',
    icon: 'document',
    order: 2,
    active: true,
  },
  {
    id: 'stat-3',
    title: 'Operacoes Coordenadas',
    value: '50+',
    icon: 'police',
    order: 3,
    active: true,
  },
]

const recruitmentMock: RecruitmentContent = {
  id: 'recruitment',
  title: 'Faca parte da instituicao',
  description:
    'Desenvolva sua carreira em uma estrutura orientada por inteligencia, processo e resultado.',
  image:
    'https://images.unsplash.com/photo-1581090700227-1e8e8d1d0f4f?auto=format&fit=crop&w=1200&q=80',
  button: { label: 'Iniciar Recrutamento', link: '/recrutamento' },
  active: true,
  order: 5,
}

const finalCtaMock: FinalCtaContent = {
  id: 'final-cta',
  title: 'Conheca nossa instituicao',
  description:
    'Acompanhe indicadores, departamentos e comunicados em uma plataforma unificada de governanca.',
  image:
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
  buttons: [
    { label: 'Ir para Institucional', link: '/institucional' },
    { label: 'Ver Noticias', link: '/noticias' },
  ],
  active: true,
  order: 8,
}

const seoMock: SeoContent = {
  title: 'Sistema Inteligente Policial | Plataforma Institucional',
  description:
    'Tecnologia, seguranca e inteligencia aplicadas a gestao institucional policial de roleplay.',
  keywords: ['sistema policial', 'inteligencia', 'institucional', 'roleplay'],
  socialImage:
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
}

const publicLayoutMock: PublicLayoutCmsPayload = {
  header: {
    appName: 'Sistema Inteligente Policial',
    loginButton: { label: 'Login', link: '/login' },
    menuItems: [
      { id: 'menu-1', label: 'Home', path: '/', order: 1, active: true },
      { id: 'menu-2', label: 'Institucional', path: '/institucional', order: 2, active: true },
      { id: 'menu-3', label: 'Departamentos', path: '/departamentos', order: 3, active: true },
      { id: 'menu-4', label: 'Recrutamento', path: '/recrutamento', order: 4, active: true },
      { id: 'menu-5', label: 'Noticias', path: '/noticias', order: 5, active: true },
      { id: 'menu-6', label: 'Galeria', path: '/galeria', order: 6, active: true },
    ],
  },
  footer: {
    institutionalText:
      'Plataforma institucional para coordenacao, informacao e inteligencia operacional.',
    links: [
      { id: 'footer-1', label: 'Institucional', path: '/institucional', order: 1, active: true },
      { id: 'footer-2', label: 'Departamentos', path: '/departamentos', order: 2, active: true },
      { id: 'footer-3', label: 'Noticias', path: '/noticias', order: 3, active: true },
    ],
    socialLinks: [
      { id: 'social-1', label: 'Discord', url: '#', icon: 'user', order: 1, active: true },
      { id: 'social-2', label: 'GitHub', url: '#', icon: 'document', order: 2, active: true },
    ],
    contact: 'contato@sistemapolicial.local',
    copyright: 'Copyright 2026 Sistema Inteligente Policial. Todos os direitos reservados.',
  },
  visualSettings: {
    primaryColor: '#1a4f93',
    accentColor: '#c7a55f',
  },
}

export const homeService = {
  async getHeroContent() {
    return Promise.resolve(heroMock)
  },

  async getStatistics() {
    return Promise.resolve(statisticsMock)
  },

  async getRecruitmentContent() {
    return Promise.resolve(recruitmentMock)
  },

  async getFinalCtaContent() {
    return Promise.resolve(finalCtaMock)
  },

  async getSeoContent() {
    return Promise.resolve(seoMock)
  },

  async getPublicLayoutContent() {
    return Promise.resolve(publicLayoutMock)
  },

  async getHomeBaseContent(): Promise<
    Pick<HomeCmsPayload, 'hero' | 'statistics' | 'recruitment' | 'finalCta' | 'seo'>
  > {
    const [hero, statistics, recruitment, finalCta, seo] = await Promise.all([
      this.getHeroContent(),
      this.getStatistics(),
      this.getRecruitmentContent(),
      this.getFinalCtaContent(),
      this.getSeoContent(),
    ])

    return { hero, statistics, recruitment, finalCta, seo }
  },
}
