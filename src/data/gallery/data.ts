import type { GalleryAlbum, GalleryCategory, GalleryImage, GallerySettings } from '@/types/gallery'

export const gallerySettingsMock: GallerySettings = {
  heroTitle: 'Galeria Institucional',
  heroDescription: 'Conheca momentos, atividades e registros da nossa instituicao.',
  pageTitle: 'Galeria Institucional | Sistema Inteligente Policial',
  pageDescription: 'Confira imagens e registros institucionais.',
  socialImage:
    'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1200&q=80',
  ctaTitle: 'Conteudo visual atualizado continuamente',
  ctaDescription:
    'A galeria e gerenciada por CMS para permitir curadoria institucional, destaques e publicacao controlada.',
  ctaButtonLabel: 'Conhecer institucional',
  ctaButtonLink: '/institucional',
}

export const galleryCategoriesMock: GalleryCategory[] = [
  {
    id: 'cat-operacoes',
    nome: 'Operacoes',
    descricao: 'Registros de atividades operacionais e coordenacao em campo.',
    icone: 'security',
    ativo: true,
  },
  {
    id: 'cat-treinamentos',
    nome: 'Treinamentos',
    descricao: 'Capacitacoes e exercicios tecnicos institucionais.',
    icone: 'course',
    ativo: true,
  },
  {
    id: 'cat-eventos',
    nome: 'Eventos',
    descricao: 'Eventos internos, encontros e comunicacao com a sociedade.',
    icone: 'document',
    ativo: true,
  },
  {
    id: 'cat-estrutura',
    nome: 'Estrutura',
    descricao: 'Instalacoes, centros de comando e ambientes de apoio.',
    icone: 'settings',
    ativo: true,
  },
]

export const galleryAlbumsMock: GalleryAlbum[] = [
  {
    id: 'operacao-coordenada-2026',
    titulo: 'Operacao Coordenada 2026',
    descricao: 'Acoes integradas com foco em resposta rapida e rastreabilidade institucional.',
    imagem_capa:
      'https://images.unsplash.com/photo-1533129028684-ccfc8a6f9277?auto=format&fit=crop&w=1200&q=80',
    categoria_id: 'cat-operacoes',
    data: '2026-06-27',
    ordem: 1,
    ativo: true,
  },
  {
    id: 'ciclo-capacitacao-tatica',
    titulo: 'Ciclo de Capacitacao Tatica',
    descricao: 'Rotina de treinamento com simulacoes e procedimentos padronizados.',
    imagem_capa:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    categoria_id: 'cat-treinamentos',
    data: '2026-06-18',
    ordem: 2,
    ativo: true,
  },
  {
    id: 'forum-institucional-inovacao',
    titulo: 'Forum Institucional de Inovacao',
    descricao: 'Encontro para alinhamento de processos, tecnologia e governanca.',
    imagem_capa:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    categoria_id: 'cat-eventos',
    data: '2026-06-07',
    ordem: 3,
    ativo: true,
  },
  {
    id: 'centro-comando-analise',
    titulo: 'Centro de Comando e Analise',
    descricao: 'Estrutura tecnica para monitoramento de indicadores em tempo real.',
    imagem_capa:
      'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1200&q=80',
    categoria_id: 'cat-estrutura',
    data: '2026-05-30',
    ordem: 4,
    ativo: true,
  },
]

export const galleryImagesMock: GalleryImage[] = [
  {
    id: 'img-1',
    album_id: 'operacao-coordenada-2026',
    titulo: 'Briefing tatico',
    descricao: 'Equipe reunida para alinhamento previo da operacao.',
    url: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1600&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=640&q=75',
    ordem: 1,
    destaque: true,
    ativo: true,
  },
  {
    id: 'img-2',
    album_id: 'operacao-coordenada-2026',
    titulo: 'Coordenacao em campo',
    descricao: 'Registro do acompanhamento integrado da equipe tecnica.',
    url: 'https://images.unsplash.com/photo-1468413253725-0d5181091126?auto=format&fit=crop&w=1600&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1468413253725-0d5181091126?auto=format&fit=crop&w=640&q=75',
    ordem: 2,
    destaque: false,
    ativo: true,
  },
  {
    id: 'img-3',
    album_id: 'ciclo-capacitacao-tatica',
    titulo: 'Instrucao pratica',
    descricao: 'Capacitacao tecnica com simulacao de cenarios de resposta.',
    url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=640&q=75',
    ordem: 1,
    destaque: true,
    ativo: true,
  },
  {
    id: 'img-4',
    album_id: 'ciclo-capacitacao-tatica',
    titulo: 'Avaliacao de procedimento',
    descricao: 'Analise coletiva dos protocolos aplicados em treinamento.',
    url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=640&q=75',
    ordem: 2,
    destaque: false,
    ativo: true,
  },
  {
    id: 'img-5',
    album_id: 'forum-institucional-inovacao',
    titulo: 'Painel de inovacao',
    descricao: 'Discussao sobre padroes e evolucao da estrategia institucional.',
    url: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1600&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=640&q=75',
    ordem: 1,
    destaque: false,
    ativo: true,
  },
  {
    id: 'img-6',
    album_id: 'centro-comando-analise',
    titulo: 'Infraestrutura de monitoramento',
    descricao: 'Centro de comando com dashboards de acompanhamento operacional.',
    url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=640&q=75',
    ordem: 1,
    destaque: true,
    ativo: true,
  },
]
