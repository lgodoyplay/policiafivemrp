import type { OrganizationStructure } from '@/types/institution'

export const institutionalStructureMock: OrganizationStructure[] = [
  {
    id: 'node-1',
    parentId: null,
    name: 'Instituicao',
    description: 'Nucleo central de governanca institucional.',
    icon: 'police',
    order: 1,
    active: true,
  },
  {
    id: 'node-2',
    parentId: 'node-1',
    name: 'Departamentos',
    description: 'Unidades macro de gestao e operacao.',
    icon: 'document',
    order: 1,
    active: true,
  },
  {
    id: 'node-3',
    parentId: 'node-2',
    name: 'Divisoes',
    description: 'Segmentacoes funcionais especializadas.',
    icon: 'investigation',
    order: 1,
    active: true,
  },
  {
    id: 'node-4',
    parentId: 'node-3',
    name: 'Unidades',
    description: 'Frentes operacionais e analiticas dedicadas.',
    icon: 'security',
    order: 1,
    active: true,
  },
  {
    id: 'node-5',
    parentId: 'node-4',
    name: 'Equipes',
    description: 'Times taticos e tecnicos de execucao.',
    icon: 'user',
    order: 1,
    active: true,
  },
]
