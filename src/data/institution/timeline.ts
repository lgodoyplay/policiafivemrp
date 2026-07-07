import type { TimelineItem } from '@/types/institution'

export const institutionalTimelineMock: TimelineItem[] = [
  {
    id: 'timeline-1',
    year: '2024',
    title: 'Fundacao da Estrutura Inicial',
    description:
      'Concepcao do modelo institucional com foco em governanca e padronizacao operacional.',
    image:
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1000&q=80',
    order: 1,
    active: true,
  },
  {
    id: 'timeline-2',
    year: '2025',
    title: 'Expansao dos Processos',
    description:
      'Ampliacao de fluxos administrativos e integracao entre departamentos estrategicos.',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
    order: 2,
    active: true,
  },
  {
    id: 'timeline-3',
    year: '2026',
    title: 'Implementacao Tecnologica',
    description:
      'Consolidacao da plataforma digital para inteligencia institucional e rastreabilidade.',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
    order: 3,
    active: true,
  },
]
