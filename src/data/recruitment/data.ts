import type {
  Application,
  ApplicationField,
  CandidateDashboardData,
  RecruitmentConfig,
  RecruitmentStep,
  Requirement,
  Vacancy,
} from '@/types/recruitment'

export const recruitmentConfigMock: RecruitmentConfig = {
  heroTitle: 'Faca parte da instituicao',
  heroDescription:
    'Participe do processo seletivo e contribua com uma organizacao orientada por inteligencia, seguranca e governanca.',
  heroImage:
    'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80',
  heroButtonLabel: 'Iniciar inscricao',
  heroButtonLink: '/recrutamento/inscricao',
  seoTitle: 'Recrutamento | Sistema Inteligente Policial',
  seoDescription: 'Participe do processo seletivo e faca parte da instituicao.',
  seoKeywords: ['recrutamento', 'candidato', 'processo seletivo', 'institucional'],
  seoSocialImage:
    'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80',
}

export const requirementsMock: Requirement[] = [
  {
    id: 'req-1',
    title: 'Idade minima',
    description: 'Possuir idade compativel com as diretrizes institucionais vigentes.',
    icon: 'user',
    order: 1,
    active: true,
  },
  {
    id: 'req-2',
    title: 'Disponibilidade',
    description: 'Disponibilidade para treinamentos, entrevistas e etapas de avaliacao.',
    icon: 'settings',
    order: 2,
    active: true,
  },
  {
    id: 'req-3',
    title: 'Conhecimentos necessarios',
    description: 'Noções de organizacao, comunicacao e responsabilidade institucional.',
    icon: 'document',
    order: 3,
    active: true,
  },
  {
    id: 'req-4',
    title: 'Requisitos adicionais',
    description: 'Documentacao obrigatoria e conformidade com os criterios administrativos.',
    icon: 'security',
    order: 4,
    active: true,
  },
]

export const recruitmentStepsMock: RecruitmentStep[] = [
  {
    id: 'step-1',
    title: 'Inscricao',
    description: 'Cadastro inicial e envio de informacoes.',
    order: 1,
    active: true,
  },
  {
    id: 'step-2',
    title: 'Analise de cadastro',
    description: 'Validacao de dados e requisitos obrigatorios.',
    order: 2,
    active: true,
  },
  {
    id: 'step-3',
    title: 'Entrevista',
    description: 'Avaliacao do perfil institucional.',
    order: 3,
    active: true,
  },
  {
    id: 'step-4',
    title: 'Avaliacao',
    description: 'Etapa tecnica e comportamental.',
    order: 4,
    active: true,
  },
  {
    id: 'step-5',
    title: 'Resultado',
    description: 'Publicacao do parecer final.',
    order: 5,
    active: true,
  },
]

export const vacanciesMock: Vacancy[] = [
  {
    id: 'vac-1',
    name: 'Analista de Inteligencia Jr',
    description: 'Apoio a monitoramento e consolidacao de dados institucionais.',
    openedAt: '2026-07-01',
    closesAt: '2026-07-30',
    status: 'aberta',
    active: true,
    order: 1,
  },
  {
    id: 'vac-2',
    name: 'Operador Tatico',
    description: 'Atuacao em protocolos operacionais coordenados.',
    openedAt: '2026-06-20',
    closesAt: '2026-07-20',
    status: 'aberta',
    active: true,
    order: 2,
  },
  {
    id: 'vac-3',
    name: 'Assistente Administrativo',
    description: 'Suporte documental e organizacao de fluxos internos.',
    openedAt: '2026-05-10',
    closesAt: '2026-06-10',
    status: 'encerrada',
    active: true,
    order: 3,
  },
]

export const applicationFieldsMock: ApplicationField[] = [
  {
    id: 'field-1',
    name: 'nome_completo',
    label: 'Nome completo',
    type: 'text',
    required: true,
    placeholder: 'Digite seu nome completo',
    order: 1,
    active: true,
  },
  {
    id: 'field-2',
    name: 'email',
    label: 'Email',
    type: 'email',
    required: true,
    placeholder: 'nome@exemplo.com',
    order: 2,
    active: true,
  },
  {
    id: 'field-3',
    name: 'telefone',
    label: 'Telefone',
    type: 'tel',
    required: true,
    placeholder: '(00) 00000-0000',
    order: 3,
    active: true,
  },
  {
    id: 'field-4',
    name: 'data_nascimento',
    label: 'Data de nascimento',
    type: 'date',
    required: true,
    order: 4,
    active: true,
  },
  {
    id: 'field-5',
    name: 'experiencia',
    label: 'Experiencia',
    type: 'textarea',
    required: false,
    placeholder: 'Descreva experiencias relevantes',
    order: 5,
    active: true,
  },
  {
    id: 'field-6',
    name: 'documento_identificacao',
    label: 'Documento de identificacao',
    type: 'file',
    required: true,
    acceptedFileTypes: ['application/pdf', 'image/png', 'image/jpeg'],
    maxFileSizeMb: 5,
    order: 6,
    active: true,
  },
]

export const applicationMock: Application = {
  id: 'app-1',
  candidateId: 'cand-1',
  vacancyId: 'vac-1',
  fields: applicationFieldsMock,
  status: 'inscricao_enviada',
}

export const candidateDashboardMock: CandidateDashboardData = {
  profile: {
    id: 'cand-1',
    fullName: 'Candidato Exemplo',
    email: 'candidato@instituicao.local',
    phone: '(11) 99999-0000',
    status: 'entrevista_agendada',
    currentStep: 'Entrevista',
  },
  nextSteps: recruitmentStepsMock,
  interviews: [
    {
      id: 'interview-1',
      date: '2026-07-14',
      time: '19:00',
      interviewer: 'Coordenacao de Recrutamento',
      status: 'agendada',
    },
  ],
  exams: [
    {
      id: 'exam-1',
      title: 'Avaliacao Basica Institucional',
      description: 'Questionario inicial de alinhamento institucional.',
      durationMinutes: 45,
      questionCount: 20,
      status: 'pendente',
    },
  ],
  result: {
    id: 'result-1',
    finalStatus: 'em_analise',
    notes: 'Processo em andamento. Aguarde novas atualizacoes.',
    publishedAt: '2026-07-07',
  },
  messages: [
    {
      id: 'msg-1',
      title: 'Inscricao recebida',
      body: 'Sua inscricao foi registrada e esta em analise.',
      createdAt: '2026-07-02',
    },
  ],
}
