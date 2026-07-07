import type { CmsIconName } from '@/types/cms'

export type RecruitmentConfig = {
  heroTitle: string
  heroDescription: string
  heroImage: string
  heroButtonLabel: string
  heroButtonLink: string
  seoTitle: string
  seoDescription: string
  seoKeywords: string[]
  seoSocialImage: string
}

export type Vacancy = {
  id: string
  name: string
  description: string
  openedAt: string
  closesAt: string
  status: 'aberta' | 'encerrada'
  active: boolean
  order: number
}

export type Requirement = {
  id: string
  title: string
  description: string
  icon: CmsIconName
  order: number
  active: boolean
}

export type RecruitmentStep = {
  id: string
  title: string
  description: string
  order: number
  active: boolean
}

export type CandidateStatusType =
  | 'inscricao_enviada'
  | 'em_analise'
  | 'entrevista_agendada'
  | 'avaliacao_pendente'
  | 'aprovado'
  | 'reprovado'
  | 'finalizado'

export type Candidate = {
  id: string
  fullName: string
  email: string
  phone?: string
  status: CandidateStatusType
  currentStep: string
}

export type ApplicationFieldType =
  | 'text'
  | 'email'
  | 'tel'
  | 'date'
  | 'textarea'
  | 'file'

export type ApplicationField = {
  id: string
  name: string
  label: string
  type: ApplicationFieldType
  required: boolean
  placeholder?: string
  maxFileSizeMb?: number
  acceptedFileTypes?: string[]
  order: number
  active: boolean
}

export type Application = {
  id: string
  candidateId: string
  vacancyId?: string
  fields: ApplicationField[]
  submittedAt?: string
  status: CandidateStatusType
}

export type Exam = {
  id: string
  title: string
  description: string
  durationMinutes: number
  questionCount: number
  status: 'pendente' | 'agendada' | 'concluida'
}

export type Interview = {
  id: string
  date: string
  time: string
  interviewer: string
  status: 'agendada' | 'realizada' | 'remarcada' | 'cancelada'
}

export type Result = {
  id: string
  finalStatus: 'aprovado' | 'reprovado' | 'em_analise'
  notes: string
  publishedAt: string
}

export type CandidateDashboardData = {
  profile: Candidate
  nextSteps: RecruitmentStep[]
  interviews: Interview[]
  exams: Exam[]
  result: Result
  messages: Array<{ id: string; title: string; body: string; createdAt: string }>
}
