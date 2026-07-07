import type { InstitutionInfo, InstitutionalSeo, MissionVision } from '@/types/institution'

export const institutionInfoMock: InstitutionInfo = {
  hero: {
    title: 'Sobre o Sistema Inteligente Policial',
    subtitle:
      'Tecnologia, inteligencia e organizacao para uma nova geracao institucional.',
    backgroundImage:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80',
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Institucional', path: '/institucional' },
    ],
    active: true,
  },
  historyTitle: 'Nossa Historia',
  historyText:
    'A instituicao foi concebida para modernizar processos administrativos e operacionais por meio de tecnologia aplicada, inteligencia de dados e governanca padronizada. Desde a fase inicial, a plataforma evolui com foco em transparencia, rastreabilidade e eficiencia interdepartamental.',
  historyImage:
    'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80',
  ctaTitle: 'Conheca nossa estrutura institucional',
  ctaDescription:
    'Explore departamentos, lideranca e iniciativas tecnologicas em uma visao integrada de governanca.',
  ctaImage:
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
  ctaButtons: [
    { label: 'Ver Departamentos', link: '/departamentos' },
    { label: 'Acessar Noticias', link: '/noticias' },
  ],
}

export const missionVisionMock: MissionVision = {
  missionTitle: 'Missao',
  missionDescription:
    'Consolidar processos institucionais com seguranca, inteligencia e padroes auditaveis.',
  missionIcon: 'security',
  visionTitle: 'Visao',
  visionDescription:
    'Ser referencia em gestao policial de roleplay baseada em tecnologia e transparencia.',
  visionIcon: 'investigation',
  active: true,
}

export const institutionalSeoMock: InstitutionalSeo = {
  title: 'Sobre o Sistema Inteligente Policial',
  description: 'Conheca a historia, missao, valores e estrutura institucional.',
  keywords: ['institucional', 'historia', 'missao', 'valores', 'estrutura'],
  socialImage:
    'https://images.unsplash.com/photo-1494172961521-33799ddd43a5?auto=format&fit=crop&w=1200&q=80',
}
