import type { NewsArticle, NewsCategory, NewsPortalConfig } from '@/types/news'

export const newsPortalConfigMock: NewsPortalConfig = {
  heroTitle: 'Noticias',
  heroDescription: 'Confira as ultimas informacoes, comunicados e novidades institucionais.',
  featuredTitle: 'Em destaque',
  pageTitle: 'Noticias | Sistema Inteligente Policial',
  pageDescription: 'Portal institucional com comunicados, eventos e atualizacoes oficiais.',
  socialImage:
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
}

export const newsCategoriesMock: NewsCategory[] = [
  {
    id: 'cat-1',
    nome: 'Institucional',
    descricao: 'Atualizacoes de diretrizes e comunicados oficiais.',
    imagem:
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80',
    ativo: true,
  },
  {
    id: 'cat-2',
    nome: 'Operacoes',
    descricao: 'Informacoes sobre operacoes e protocolos em campo.',
    imagem:
      'https://images.unsplash.com/photo-1533129028684-ccfc8a6f9277?auto=format&fit=crop&w=800&q=80',
    ativo: true,
  },
  {
    id: 'cat-3',
    nome: 'Treinamentos',
    descricao: 'Programas de capacitação e desenvolvimento institucional.',
    imagem:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    ativo: true,
  },
  {
    id: 'cat-4',
    nome: 'Comunicados',
    descricao: 'Avisos e publicacoes administrativas.',
    imagem:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
    ativo: true,
  },
  {
    id: 'cat-5',
    nome: 'Eventos',
    descricao: 'Eventos e agendas institucionais.',
    imagem:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
    ativo: true,
  },
]

const authorA = {
  id: 'author-1',
  nome: 'Assessoria Institucional',
  cargo: 'Comunicacao Oficial',
}

const authorB = {
  id: 'author-2',
  nome: 'Diretoria Operacional',
  cargo: 'Comando Tecnico',
}

export const newsArticlesMock: NewsArticle[] = [
  {
    id: 'news-1',
    titulo: 'Atualizacao de protocolo operacional integrado',
    slug: 'atualizacao-protocolo-operacional-integrado',
    resumo: 'Novas diretrizes elevam rastreabilidade e padrao de resposta em campo.',
    conteudo:
      'A instituicao publicou um conjunto de ajustes para padronizacao de rotinas operacionais, reforcando transparencia, conformidade e controle de evidencias em todas as etapas.',
    imagemCapa:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80',
    categoriaId: 'cat-2',
    autor: authorB,
    dataPublicacao: '2026-07-02',
    status: 'publicado',
    destaque: true,
    createdAt: '2026-07-01T10:00:00.000Z',
    seo: {
      title: 'Atualizacao de protocolo operacional integrado',
      description: 'Diretrizes oficiais para operacoes com maior controle e rastreabilidade.',
      keywords: ['operacoes', 'protocolo', 'institucional'],
      socialImage:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
      slug: 'atualizacao-protocolo-operacional-integrado',
    },
  },
  {
    id: 'news-2',
    titulo: 'Programa trimestral de capacitacao tecnica',
    slug: 'programa-trimestral-capacitacao-tecnica',
    resumo: 'Nova trilha de treinamentos com foco em inteligencia e seguranca institucional.',
    conteudo:
      'O plano de capacitacao contempla modulos praticos e teoricos para fortalecer padroes de governanca, analise e resposta institucional em diferentes cenarios.',
    imagemCapa:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=80',
    categoriaId: 'cat-3',
    autor: authorA,
    dataPublicacao: '2026-06-29',
    status: 'publicado',
    destaque: true,
    createdAt: '2026-06-28T16:30:00.000Z',
    seo: {
      title: 'Programa trimestral de capacitacao tecnica',
      description: 'Capacitacao institucional para padroes operacionais e analiticos.',
      keywords: ['treinamento', 'capacitacao', 'institucional'],
      socialImage:
        'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
      slug: 'programa-trimestral-capacitacao-tecnica',
    },
  },
  {
    id: 'news-3',
    titulo: 'Calendario oficial de eventos do semestre',
    slug: 'calendario-oficial-eventos-semestre',
    resumo: 'Agenda institucional com workshops, encontros tecnicos e comunicados publicos.',
    conteudo:
      'A agenda semestral consolida eventos de alinhamento, divulgacao e desenvolvimento institucional, com foco em transparencia e integracao entre frentes operacionais.',
    imagemCapa:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=80',
    categoriaId: 'cat-5',
    autor: authorA,
    dataPublicacao: '2026-06-24',
    status: 'publicado',
    destaque: false,
    createdAt: '2026-06-24T11:00:00.000Z',
    seo: {
      title: 'Calendario oficial de eventos do semestre',
      description: 'Confira os principais eventos institucionais do periodo.',
      keywords: ['eventos', 'agenda', 'institucional'],
      socialImage:
        'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
      slug: 'calendario-oficial-eventos-semestre',
    },
  },
  {
    id: 'news-4',
    titulo: 'Boletim semanal de comunicados administrativos',
    slug: 'boletim-semanal-comunicados-administrativos',
    resumo: 'Atualizacoes de rotinas, prazos e orientacoes administrativas internas.',
    conteudo:
      'Foram divulgadas atualizacoes sobre fluxos documentais, prazos e orientacoes de compliance para rotinas institucionais de apoio operacional.',
    imagemCapa:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80',
    categoriaId: 'cat-4',
    autor: authorA,
    dataPublicacao: '2026-06-20',
    status: 'publicado',
    destaque: false,
    createdAt: '2026-06-20T08:45:00.000Z',
    seo: {
      title: 'Boletim semanal de comunicados administrativos',
      description: 'Comunicados e orientacoes para fluxos institucionais.',
      keywords: ['comunicados', 'administrativo', 'boletim'],
      socialImage:
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
      slug: 'boletim-semanal-comunicados-administrativos',
    },
  },
]
