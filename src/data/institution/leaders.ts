import type { LeaderProfile } from '@/types/institution'

export const institutionalLeadersMock: LeaderProfile[] = [
  {
    id: 'leader-1',
    name: 'Direcao Estrategica',
    role: 'Diretoria Geral',
    photo:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
    description: 'Coordenacao de diretrizes, governanca e evolucao institucional.',
    order: 1,
    active: true,
  },
  {
    id: 'leader-2',
    name: 'Coordenacao Operacional',
    role: 'Gestao de Operacoes',
    photo:
      'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=800&q=80',
    description: 'Supervisao de unidades taticas e padronizacao de resposta em campo.',
    order: 2,
    active: true,
  },
  {
    id: 'leader-3',
    name: 'Gestao de Inteligencia',
    role: 'Coordenacao Analitica',
    photo:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    description: 'Integracao de dados e suporte a decisoes estrategicas institucionais.',
    order: 3,
    active: true,
  },
]
