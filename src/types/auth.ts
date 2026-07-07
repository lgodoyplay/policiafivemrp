export type Permission = {
  id: string
  nome: string
  descricao?: string
}

export type UserProfile = {
  id: string
  email: string
  nome?: string
  foto?: string
  cargo?: string
  departamento?: string
  permissions: Permission[]
}

export type AuthSession = {
  accessToken: string
  refreshToken: string
  expiresAt: number | null
}

export type AuthResponse = {
  success: boolean
  user: UserProfile | null
  session: AuthSession | null
  error: string | null
}
