import type { Department, DepartmentMember, Division, Unit } from '@/types/department'

export const departmentsMock: Department[] = [
  {
    id: 'dep-1',
    nome: 'Departamento de Investigacao',
    slug: 'departamento-investigacao',
    sigla: 'DINV',
    descricao: 'Analise investigativa, consolidacao de evidencias e suporte tecnico-operacional.',
    historia:
      'Criado para estruturar processos investigativos com metodologia, rastreabilidade e padrao institucional.',
    imagem:
      'https://images.unsplash.com/photo-1494172961521-33799ddd43a5?auto=format&fit=crop&w=1200&q=80',
    icone: 'investigation',
    responsavel: 'Coordenacao Investigativa',
    categoria: 'Investigacao',
    ordem: 1,
    ativo: true,
    imagemPrincipal:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80',
    galeria: [
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80',
    ],
  },
  {
    id: 'dep-2',
    nome: 'Departamento de Inteligencia',
    slug: 'departamento-inteligencia',
    sigla: 'DINT',
    descricao: 'Correlacao de dados, analise de risco e apoio estrategico para tomada de decisao.',
    historia:
      'Constituido para transformar dados operacionais em inteligencia institucional aplicavel.',
    imagem:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    icone: 'security',
    responsavel: 'Coordenacao de Inteligencia',
    categoria: 'Inteligencia',
    ordem: 2,
    ativo: true,
    imagemPrincipal:
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'dep-3',
    nome: 'Departamento de Operacoes',
    slug: 'departamento-operacoes',
    sigla: 'DOPS',
    descricao: 'Planejamento tatico, coordenacao de resposta e execucao de protocolos operacionais.',
    historia:
      'Evoluiu para centralizar o comando operacional com foco em rapidez e conformidade.',
    imagem:
      'https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa?auto=format&fit=crop&w=1200&q=80',
    icone: 'police',
    responsavel: 'Comando Operacional',
    categoria: 'Operacoes',
    ordem: 3,
    ativo: true,
    imagemPrincipal:
      'https://images.unsplash.com/photo-1533129028684-ccfc8a6f9277?auto=format&fit=crop&w=1400&q=80',
  },
]

export const divisionsMock: Division[] = [
  {
    id: 'div-1',
    departmentId: 'dep-1',
    nome: 'Divisao de Analise Forense',
    descricao: 'Consolidacao tecnica de evidencias e laudos operacionais.',
    imagem:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80',
    ordem: 1,
    ativo: true,
  },
  {
    id: 'div-2',
    departmentId: 'dep-1',
    nome: 'Divisao de Investigacao de Campo',
    descricao: 'Coleta de informacoes e verificacao em ambiente operacional.',
    imagem:
      'https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=1000&q=80',
    ordem: 2,
    ativo: true,
  },
  {
    id: 'div-3',
    departmentId: 'dep-2',
    nome: 'Divisao de Monitoramento',
    descricao: 'Acompanhamento de dados em tempo real para suporte estrategico.',
    imagem:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
    ordem: 1,
    ativo: true,
  },
  {
    id: 'div-4',
    departmentId: 'dep-3',
    nome: 'Divisao de Planejamento Tatico',
    descricao: 'Estruturacao de protocolos e cenarios operacionais.',
    imagem:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
    ordem: 1,
    ativo: true,
  },
]

export const unitsMock: Unit[] = [
  {
    id: 'unit-1',
    divisionId: 'div-1',
    nome: 'Unidade de Evidencias Digitais',
    descricao: 'Tratamento de vestigios digitais e trilhas de auditoria.',
    imagem:
      'https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=1000&q=80',
    ordem: 1,
    ativo: true,
  },
  {
    id: 'unit-2',
    divisionId: 'div-2',
    nome: 'Unidade de Diligencias',
    descricao: 'Execucao de verificacoes em campo e levantamentos complementares.',
    imagem:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
    ordem: 1,
    ativo: true,
  },
  {
    id: 'unit-3',
    divisionId: 'div-3',
    nome: 'Unidade de Correlacao',
    descricao: 'Cruza informacoes para deteccao de padroes operacionais.',
    imagem:
      'https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?auto=format&fit=crop&w=1000&q=80',
    ordem: 1,
    ativo: true,
  },
]

export const departmentMembersMock: DepartmentMember[] = []
