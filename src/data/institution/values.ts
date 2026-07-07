import type { TechnologyFeature, ValueItem } from '@/types/institution'

export const institutionalValuesMock: ValueItem[] = [
  {
    id: 'value-1',
    title: 'Integridade',
    description: 'Atuacao baseada em etica institucional e responsabilidade operacional.',
    icon: 'security',
    order: 1,
    active: true,
  },
  {
    id: 'value-2',
    title: 'Transparencia',
    description: 'Processos claros, rastreaveis e orientados por evidencias.',
    icon: 'document',
    order: 2,
    active: true,
  },
  {
    id: 'value-3',
    title: 'Colaboracao',
    description: 'Integracao entre unidades para ganho de eficiencia institucional.',
    icon: 'user',
    order: 3,
    active: true,
  },
  {
    id: 'value-4',
    title: 'Inovacao',
    description: 'Evolucao continua de metodos e ferramentas de inteligencia.',
    icon: 'settings',
    order: 4,
    active: true,
  },
]

export const technologyFeaturesMock: TechnologyFeature[] = [
  {
    id: 'tech-1',
    title: 'Banco de Dados Estruturado',
    description: 'Arquitetura preparada para historico, auditoria e alta disponibilidade.',
    icon: 'document',
    image:
      'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=1000&q=80',
    active: true,
    order: 1,
  },
  {
    id: 'tech-2',
    title: 'Seguranca Aplicada',
    description: 'Validacao de dados e controles de acesso orientados por boas praticas.',
    icon: 'security',
    image:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80',
    active: true,
    order: 2,
  },
  {
    id: 'tech-3',
    title: 'Automacao de Fluxos',
    description: 'Reducao de tarefas manuais com processos padronizados e rastreaveis.',
    icon: 'settings',
    image:
      'https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=1000&q=80',
    active: true,
    order: 3,
  },
  {
    id: 'tech-4',
    title: 'Inteligencia Operacional',
    description: 'Consolidacao de informacoes para apoio a decisoes taticas e estrategicas.',
    icon: 'investigation',
    image:
      'https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?auto=format&fit=crop&w=1000&q=80',
    active: true,
    order: 4,
  },
]
