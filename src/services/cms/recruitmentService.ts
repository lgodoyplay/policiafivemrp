import {
  applicationFieldsMock,
  applicationMock,
  candidateDashboardMock,
  recruitmentConfigMock,
  recruitmentStepsMock,
  requirementsMock,
  vacanciesMock,
} from '@/data/recruitment/data'
import { sanitizeInput } from '@/utils/sanitize'
import type {
  Application,
  ApplicationField,
  CandidateDashboardData,
  RecruitmentConfig,
  RecruitmentStep,
  Requirement,
  Vacancy,
} from '@/types/recruitment'

const CANDIDATE_TOKEN_KEY = 'sip-candidate-token'

export const recruitmentService = {
  async getRecruitmentConfig(): Promise<RecruitmentConfig> {
    return Promise.resolve(recruitmentConfigMock)
  },

  async getRequirements(): Promise<Requirement[]> {
    return Promise.resolve(requirementsMock.filter((item) => item.active).sort((a, b) => a.order - b.order))
  },

  async getRecruitmentSteps(): Promise<RecruitmentStep[]> {
    return Promise.resolve(
      recruitmentStepsMock.filter((item) => item.active).sort((a, b) => a.order - b.order),
    )
  },

  async getOpenVacancies(): Promise<Vacancy[]> {
    return Promise.resolve(vacanciesMock.filter((item) => item.active).sort((a, b) => a.order - b.order))
  },

  async getApplicationFields(): Promise<ApplicationField[]> {
    return Promise.resolve(
      applicationFieldsMock.filter((field) => field.active).sort((a, b) => a.order - b.order),
    )
  },

  async submitApplication(payload: Record<string, unknown>): Promise<Application> {
    const sanitized: Record<string, unknown> = {}

    Object.entries(payload).forEach(([key, value]) => {
      if (typeof value === 'string') {
        sanitized[key] = sanitizeInput(value)
      } else {
        sanitized[key] = value
      }
    })

    console.info('Application submitted (mock):', sanitized)
    return Promise.resolve({ ...applicationMock, submittedAt: new Date().toISOString() })
  },

  async uploadDocument(file: File) {
    return Promise.resolve({
      name: file.name,
      size: file.size,
      mimeType: file.type,
      storagePath: `recruitment/mock/${Date.now()}-${file.name}`,
      provider: 'supabase-storage-prepared',
    })
  },

  async candidateLogin(email: string, password: string) {
    if (!email || !password) {
      throw new Error('Credenciais invalidas.')
    }

    localStorage.setItem(CANDIDATE_TOKEN_KEY, 'candidate-session-mock-token')
    localStorage.setItem('sip-candidate-email', email)
    return Promise.resolve({ ok: true })
  },

  async candidateLogout() {
    localStorage.removeItem(CANDIDATE_TOKEN_KEY)
    localStorage.removeItem('sip-candidate-email')
    return Promise.resolve({ ok: true })
  },

  isCandidateAuthenticated() {
    return Boolean(localStorage.getItem(CANDIDATE_TOKEN_KEY))
  },

  async getCandidateDashboard(): Promise<CandidateDashboardData> {
    if (!this.isCandidateAuthenticated()) {
      throw new Error('Sessao do candidato nao encontrada.')
    }

    const email = localStorage.getItem('sip-candidate-email')
    return Promise.resolve({
      ...candidateDashboardMock,
      profile: {
        ...candidateDashboardMock.profile,
        email: email ?? candidateDashboardMock.profile.email,
      },
    })
  },

  async getNotificationConfig() {
    return Promise.resolve({
      onApplicationCreated: true,
      onStepChanged: true,
      onResultPublished: true,
      channels: ['in_app', 'email_future'],
    })
  },
}
