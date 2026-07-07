import type { AdminProfileSummary } from '@/types/dashboard'

const currentUserMock: AdminProfileSummary = {
  nome: 'Operador Institucional',
  email: 'operador@institucional.gov',
  cargo: 'Gestor Administrativo',
  departamento: 'Comando Central',
}

export const userService = {
  async getCurrentProfile() {
    return Promise.resolve(currentUserMock)
  },
}
